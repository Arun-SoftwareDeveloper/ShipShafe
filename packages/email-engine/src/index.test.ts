import { describe, expect, it } from 'vitest';
import { loadConfig } from '@shipshape/config';
import {
  EMAIL_EVENT_REGISTRY,
  escapeHtml,
  renderEmailTemplate,
  sanitizeHeader,
  sendTransactionalEmail,
} from './index.js';

describe('@shipshape/email-engine', () => {
  it('escapes HTML and strips CRLF header injection attempts', () => {
    expect(escapeHtml('<script>alert(1)</script>')).toBe('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(sanitizeHeader('Hello\r\nBcc: attacker@evil.com')).toBe('Hello Bcc: attacker@evil.com');
  });

  it('renders branded HTML and plain-text templates for registered events', () => {
    expect(EMAIL_EVENT_REGISTRY.USER_REGISTERED.mandatory).toBe(true);
    const tpl = renderEmailTemplate({
      eventId: 'PROJECT_CREATED',
      recipientName: 'Maya <Admin>',
      recipientEmail: 'maya@shipshape.dev',
      summary: 'Project checkout-service was created.',
      resourceRef: 'checkout-service',
      actionUrl: 'http://localhost:3000/workspace',
      actionLabel: 'Open Workspace',
    });
    expect(tpl.subject).toBe('Project Created: checkout-service');
    expect(tpl.html).toContain('Maya &lt;Admin&gt;');
    expect(tpl.text).toContain('nexusoperations001@gmail.com');
  });

  it('returns explicit FAILED status when SMTP is not configured (never fakes delivery)', async () => {
    const cfg = loadConfig({ EMAIL_PROVIDER: 'disabled' });
    const res = await sendTransactionalEmail(
      {
        eventId: 'USER_REGISTERED',
        recipientName: 'Maya',
        recipientEmail: 'maya@shipshape.dev',
        summary: 'Welcome to ShipShape',
        actionUrl: 'http://localhost:3000',
        actionLabel: 'Open ShipShape',
      },
      cfg
    );
    expect(res.status).toBe('FAILED');
    expect(res.error).toContain('not configured');
  });
});
