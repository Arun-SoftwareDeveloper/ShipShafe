import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('c:/ARUN - 2026/NextJS/tracemind/node_modules/playwright');

const ROOT = 'c:/ARUN - 2026/NextJS/shipshape';
const WEB_DIR = path.join(ROOT, 'apps/web');
const SCREENSHOT_DIR = path.join(WEB_DIR, 'public/screenshots');
const PDF_DIR = path.join(ROOT, 'docs/pdfs');

fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
fs.mkdirSync(PDF_DIR, { recursive: true });

const ROUTES = [
  { route: '/', file: 'overview.png', title: 'Project Overview' },
  { route: '/onboarding', file: 'onboarding.png', title: 'Interactive Onboarding' },
  { route: '/login', file: 'login.png', title: 'Authentication' },
  { route: '/qa', file: 'qa.png', title: 'QA Automation Center' },
  { route: '/accessibility', file: 'accessibility.png', title: 'Accessibility Lab' },
  { route: '/performance', file: 'performance.png', title: 'Performance Lab' },
  { route: '/system-design', file: 'system-design.png', title: 'System Design Studio' },
  { route: '/devops', file: 'devops.png', title: 'DevOps Command Center' },
  { route: '/security', file: 'security.png', title: 'Security Center' },
  { route: '/releases', file: 'releases.png', title: 'Release Quality Gate' },
];

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

const PDF_SPECS = [
  {
    file: '01-Product-Overview.pdf',
    title: 'ShipShape — Product Overview',
    subtitle: 'Understand. Test. Optimize. Ship with Confidence.',
    sections: [
      { heading: '1. Platform Vision', body: 'ShipShape unifies repository intelligence, automated QA (unit, API, E2E), WCAG 2.2 accessibility auditing, k6 performance testing, system design modeling, DevOps/security checks, and release quality gating into one TypeScript-first engineering control center.' },
      { heading: '2. Who Uses ShipShape', body: 'Individual developers, QA automation engineers, DevOps/SRE teams, and engineering managers—supported via Beginner Mode (plain-English guidance) and Engineering Mode (raw logs, selectors, and p95/p99 telemetry).' },
    ],
    screenshot: 'overview.png',
  },
  {
    file: '02-First-Time-User-Guide.pdf',
    title: 'ShipShape — First-Time User Guide',
    subtitle: '9-Step Interactive Onboarding & Core Concepts',
    sections: [
      { heading: '1. Core Concepts', body: 'Learn what software quality, repositories, automated testing, API testing, accessibility, performance, CI/CD, and release quality gates mean in plain English.' },
      { heading: '2. 9-Step Walkthrough', body: 'Create a project -> Connect sample repo -> Configure suites -> Run sample test -> Review results -> Inspect issue -> Simulate fix -> Re-run test -> Evaluate release readiness.' },
    ],
    screenshot: 'onboarding.png',
  },
  {
    file: '03-Complete-Feature-Guide.pdf',
    title: 'ShipShape — Complete Feature Guide',
    subtitle: 'Modules M01–M12 & Universal Design System',
    sections: [
      { heading: '1. Modules', body: 'Covers Project Overview, Onboarding, Recruiter Demo, Repository Explorer, QA Automation, Accessibility Lab, Performance Lab, System Design Studio, DevOps Center, Security Center, Observability, AI Copilot, Release Quality Gate, and Reports.' },
      { heading: '2. Provenance Guarantee', body: 'Every metric is explicitly tagged as Measured, Demo Fixture (Simulated), or Analytical Estimate.' },
    ],
    screenshot: 'system-design.png',
  },
  {
    file: '04-QA-and-Testing-Workflow-Guide.pdf',
    title: 'ShipShape — QA & Testing Workflow Guide',
    subtitle: 'Unit, API, Browser Automation & Self-Testing',
    sections: [
      { heading: '1. Automated Testing Pyramid', body: 'ShipShape executes Vitest unit tests, Supertest API contract tests, and isolated Playwright browser suites via BullMQ workers.' },
      { heading: '2. Verified Self-Tests', body: '11/11 monorepo foundation tests (@shipshape/api, @shipshape/config, @shipshape/validation) and 6/6 @universe/ui component tests pass.' },
    ],
    screenshot: 'qa.png',
  },
  {
    file: '05-Accessibility-and-Performance-Guide.pdf',
    title: 'ShipShape — Accessibility & Performance Guide',
    subtitle: 'WCAG 2.2 AA Auditing & k6 Load Testing',
    sections: [
      { heading: '1. Accessibility Lab', body: 'Automated axe-core checks detect missing labels, contrast gaps, and focus issues while explicitly distinguishing automated coverage from full manual WCAG 2.2 AA compliance.' },
      { heading: '2. Performance Engineering Lab', body: 'Configures k6 VUs and target URLs behind SSRF validation and an explicit authorization dialog, tracking p50, p90, p95, and p99 latency.' },
    ],
    screenshot: 'accessibility.png',
  },
  {
    file: '06-System-Architecture-Guide.pdf',
    title: 'ShipShape — System Architecture Guide',
    subtitle: 'Control Plane, Isolated Workers & Threat Model',
    sections: [
      { heading: '1. Modular Monorepo', body: 'apps/web (Next.js 15), apps/api (Express 5 + Mongoose), apps/worker & apps/scheduler (BullMQ + Redis), and shared packages (@shipshape/shared-types, @shipshape/config, @shipshape/validation).' },
      { heading: '2. Security Boundaries', body: 'Untrusted code never runs in apps/api. All external targets pass SSRF IP/metadata checks, tokens use AES-256-GCM encryption, and secrets are redacted from logs.' },
    ],
    screenshot: 'devops.png',
  },
  {
    file: '07-Recruiter-Demo-Guide.pdf',
    title: 'ShipShape — Recruiter Demo Guide',
    subtitle: '5–10 Minute Guided Evaluation',
    sections: [
      { heading: '1. Evaluation Tour (/demo)', body: 'Step through Repository Intelligence, QA Automation, Accessibility Lab, Performance Lab, System Design Studio, Security, Release Quality Gate, and Engineering Highlights.' },
      { heading: '2. Demo Account', body: 'Provisioned locally for nexusoperations001@gmail.com via npm run seed:demo --workspace=apps/api (only bcrypt hash stored in MongoDB).' },
    ],
    screenshot: 'releases.png',
  },
];

async function main() {
  const server = spawn('npx', ['next', 'start', '-p', '3099'], {
    cwd: WEB_DIR,
    shell: true,
    stdio: 'ignore',
  });

  try {
    await waitForServer('http://127.0.0.1:3099/');
    const browser = await chromium.launch({ channel: 'msedge', headless: true });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    for (const item of ROUTES) {
      await page.goto(`http://127.0.0.1:3099${item.route}`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, item.file), fullPage: false });
      console.log(`Captured ${item.file}`);
    }

    for (const spec of PDF_SPECS) {
      const imgPath = path.join(SCREENSHOT_DIR, spec.screenshot);
      const imgB64 = fs.readFileSync(imgPath).toString('base64');
      const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; margin: 40px; line-height: 1.55; }
  .cover { border-bottom: 3px solid #10b981; padding-bottom: 16px; margin-bottom: 24px; }
  h1 { margin: 0; font-size: 24px; }
  .sub { color: #475569; font-size: 13px; margin-top: 4px; }
  .toc { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 18px; margin-bottom: 24px; }
  .toc h2 { font-size: 13px; margin: 0 0 8px; text-transform: uppercase; color: #475569; }
  .toc ul { margin: 0; padding-left: 18px; font-size: 12px; }
  h2.sec { font-size: 16px; color: #059669; margin-top: 20px; }
  p { font-size: 12.5px; color: #334155; }
  .shot { margin-top: 22px; border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden; }
  .shot img { width: 100%; display: block; }
  .cap { font-size: 11px; color: #64748b; padding: 8px 12px; background: #f8fafc; border-top: 1px solid #e2e8f0; }
</style>
</head>
<body>
  <div class="cover">
    <h1>${spec.title}</h1>
    <div class="sub">${spec.subtitle}</div>
  </div>
  <div class="toc">
    <h2>Contents</h2>
    <ul>
      ${spec.sections.map((s) => `<li>${s.heading}</li>`).join('')}
      <li>Application Screenshot Evidence</li>
    </ul>
  </div>
  ${spec.sections.map((s) => `<h2 class="sec">${s.heading}</h2><p>${s.body}</p>`).join('')}
  <div class="shot">
    <img src="data:image/png;base64,${imgB64}" alt="${spec.title}" />
    <div class="cap">Captured from running ShipShape Next.js application (${spec.screenshot})</div>
  </div>
</body>
</html>`;

      await page.setContent(html, { waitUntil: 'load' });
      await page.pdf({
        path: path.join(PDF_DIR, spec.file),
        format: 'A4',
        printBackground: true,
        displayHeaderFooter: true,
        headerTemplate: '<div style="font-size:8px;color:#64748b;width:100%;text-align:right;padding-right:20px;">ShipShape Documentation</div>',
        footerTemplate: '<div style="font-size:8px;color:#64748b;width:100%;text-align:center;">Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>',
        margin: { top: '40px', bottom: '45px', left: '30px', right: '30px' },
      });
      console.log(`Generated ${spec.file}`);
    }

    await browser.close();
    if (errors.length > 0) {
      throw new Error(`Page errors detected: ${errors.join('; ')}`);
    }
    console.log('ALL_SCREENSHOTS_AND_PDFS_OK');
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
