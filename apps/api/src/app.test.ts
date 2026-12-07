import { describe, expect, it } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { loadConfig } from '@shipshape/config';
import { createApp } from './app.js';
import { hasAllowedRole } from './middleware/rbac.js';

describe('shipshape-api foundation', () => {
  const config = loadConfig({ NODE_ENV: 'test' });
  const app = createApp(config);

  it('GET /health returns 200 OK with service status', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.service).toBe('shipshape-api');
    expect(res.body.data.status).toBe('ok');
  });

  it('rejects unauthenticated access to /api/v1/workspaces with 401', async () => {
    const res = await request(app).get('/api/v1/workspaces');
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('validates registration payload with Zod and returns 400 on weak password', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({
      email: 'dev@shipshape.dev',
      password: '123',
      name: 'Dev',
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('enforces RBAC role permissions accurately', () => {
    expect(hasAllowedRole('Owner', ['Developer'])).toBe(true);
    expect(hasAllowedRole('Developer', ['Owner', 'Admin', 'Developer'])).toBe(true);
    expect(hasAllowedRole('Viewer', ['Owner', 'Admin', 'Developer'])).toBe(false);
  });

  it('POST /api/v1/copilot/chat requires auth and returns 503 AI_NOT_CONFIGURED when no LLM key is set', async () => {
    const unauth = await request(app)
      .post('/api/v1/copilot/chat')
      .send({ question: 'Why did my test fail?' });
    expect(unauth.status).toBe(401);

    const token = jwt.sign(
      { sub: '507f1f77bcf86cd799439011', email: 'qa@shipshape.dev' },
      config.JWT_SECRET
    );
    const authed = await request(app)
      .post('/api/v1/copilot/chat')
      .set('Authorization', `Bearer ${token}`)
      .send({ question: 'Why did my email validation test fail?' });
    expect(authed.status).toBe(503);
    expect(authed.body.success).toBe(false);
    expect(authed.body.error.code).toBe('AI_NOT_CONFIGURED');
  });

  it('rejects unauthenticated access to /api/v1/notifications with 401', async () => {
    const res = await request(app).get('/api/v1/notifications');
    expect(res.status).toBe(401);
  });

  it('POST /api/v1/repositories/analyze inspects shipshape read-only when authenticated', async () => {
    const token = jwt.sign(
      { sub: '507f1f77bcf86cd799439011', email: 'qa@shipshape.dev' },
      config.JWT_SECRET
    );
    const res = await request(app)
      .post('/api/v1/repositories/analyze')
      .set('Authorization', `Bearer ${token}`)
      .send({ target: 'shipshape' });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.frameworks).toContain('Express.js');
  });

  it('POST /api/v1/qa/strategy generates test cases and /api-probe blocks SSRF targets', async () => {
    const token = jwt.sign(
      { sub: '507f1f77bcf86cd799439011', email: 'qa@shipshape.dev' },
      config.JWT_SECRET
    );
    const strat = await request(app)
      .post('/api/v1/qa/strategy')
      .set('Authorization', `Bearer ${token}`)
      .send({ target: 'shipshape' });
    expect(strat.status).toBe(200);
    expect(strat.body.data.totalCases).toBeGreaterThan(0);

    const ssrf = await request(app)
      .post('/api/v1/qa/api-probe')
      .set('Authorization', `Bearer ${token}`)
      .send({ url: 'http://169.254.169.254/latest/meta-data' });
    expect(ssrf.status).toBe(400);
    expect(ssrf.body.error.code).toBe('VALIDATION_ERROR');
  });
});
