import nodemailer from 'nodemailer';
import type { AppConfig } from '@shipshape/config';

/**
 * Centralized Email Event Registry — strictly limited to events backed by real ShipShape features.
 */
export const EMAIL_EVENT_REGISTRY = {
  USER_REGISTERED: {
    templateId: 'welcome',
    category: 'accountSecurity',
    mandatory: true,
    subjectPrefix: 'Welcome to ShipShape',
  },
  LOGIN_FROM_NEW_DEVICE: {
    templateId: 'login-security-alert',
    category: 'accountSecurity',
    mandatory: true,
    subjectPrefix: 'Security Alert: New Sign-In',
  },
  WORKSPACE_CREATED: {
    templateId: 'workspace-created',
    category: 'workspaceAndProjects',
    mandatory: false,
    subjectPrefix: 'Workspace Created',
  },
  PROJECT_CREATED: {
    templateId: 'project-created',
    category: 'workspaceAndProjects',
    mandatory: false,
    subjectPrefix: 'Project Created',
  },
  BACKGROUND_JOB_FAILED: {
    templateId: 'system-alert',
    category: 'backgroundJobs',
    mandatory: false,
    subjectPrefix: 'Background Worker Alert',
  },
  SYSTEM_SERVICE_DEGRADED: {
    templateId: 'system-alert',
    category: 'systemAlerts',
    mandatory: true,
    subjectPrefix: 'System Service Degraded',
  },
  SYSTEM_RECOVERED: {
    templateId: 'system-alert',
    category: 'systemAlerts',
    mandatory: false,
    subjectPrefix: 'System Service Recovered',
  },
} as const;

export type EmailEventId = keyof typeof EMAIL_EVENT_REGISTRY;

export type EmailDeliveryStatus =
  | 'QUEUED'
  | 'PROCESSING'
  | 'PROVIDER_ACCEPTED'
  | 'DELIVERED'
  | 'BOUNCED'
  | 'REJECTED'
  | 'FAILED';

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHeader(input: string): string {
  return input.replace(/[\r\n]+/g, ' ').trim();
}

export interface EmailTemplatePayload {
  eventId: EmailEventId;
  recipientName: string;
  recipientEmail: string;
  summary: string;
  actionUrl: string;
  actionLabel: string;
  resourceRef?: string;
  timestampIso?: string;
}

export function renderEmailTemplate(payload: EmailTemplatePayload): {
  templateId: string;
  subject: string;
  html: string;
  text: string;
} {
  const meta = EMAIL_EVENT_REGISTRY[payload.eventId];
  const timestamp = payload.timestampIso ?? new Date().toISOString();
  const safeName = escapeHtml(payload.recipientName);
  const safeSummary = escapeHtml(payload.summary);
  const safeRef = payload.resourceRef ? escapeHtml(payload.resourceRef) : null;
  const safeUrl = escapeHtml(payload.actionUrl);
  const safeAction = escapeHtml(payload.actionLabel);
  const subject = sanitizeHeader(
    payload.resourceRef ? `${meta.subjectPrefix}: ${payload.resourceRef}` : meta.subjectPrefix
  );

  const html = `<!doctype html>
<html>
<body style="font-family:system-ui,-apple-system,sans-serif;background:#070b12;color:#f1f5f9;padding:24px;">
  <div style="max-width:560px;margin:0 auto;background:#0d1422;border:1px solid #1e293b;border-radius:12px;padding:24px;">
    <div style="font-size:18px;font-weight:700;color:#10b981;margin-bottom:12px;">ShipShape</div>
    <p style="font-size:14px;">Hello ${safeName},</p>
    <p style="font-size:14px;color:#cbd5e1;line-height:1.6;">${safeSummary}</p>
    ${safeRef ? `<p style="font-size:12px;color:#94a3b8;">Reference: <code>${safeRef}</code></p>` : ''}
    <p style="font-size:12px;color:#94a3b8;">Timestamp (UTC): ${escapeHtml(timestamp)} • Event: ${payload.eventId}</p>
    <div style="margin:20px 0;">
      <a href="${safeUrl}" style="display:inline-block;background:#10b981;color:#052e16;font-weight:600;font-size:13px;padding:10px 18px;border-radius:8px;text-decoration:none;">${safeAction}</a>
    </div>
    <hr style="border:none;border-top:1px solid #1e293b;margin:20px 0;" />
    <p style="font-size:11px;color:#64748b;">ShipShape Quality Control OS • Support: nexusoperations001@gmail.com</p>
  </div>
</body>
</html>`;

  const text = [
    `ShipShape — ${subject}`,
    `Hello ${payload.recipientName},`,
    payload.summary,
    payload.resourceRef ? `Reference: ${payload.resourceRef}` : '',
    `Timestamp (UTC): ${timestamp} | Event: ${payload.eventId}`,
    `${payload.actionLabel}: ${payload.actionUrl}`,
    `Support: nexusoperations001@gmail.com`,
  ]
    .filter(Boolean)
    .join('\n\n');

  return { templateId: meta.templateId, subject, html, text };
}

export async function sendTransactionalEmail(
  payload: EmailTemplatePayload,
  config: AppConfig
): Promise<{ status: EmailDeliveryStatus; messageId?: string; error?: string }> {
  if (config.EMAIL_PROVIDER !== 'smtp' || !config.SMTP_HOST || !config.SMTP_PASSWORD) {
    return {
      status: 'FAILED',
      error: 'EMAIL_PROVIDER=smtp and SMTP_HOST/SMTP_PASSWORD are not configured.',
    };
  }

  const rendered = renderEmailTemplate(payload);
  const transporter = nodemailer.createTransport({
    host: config.SMTP_HOST,
    port: config.SMTP_PORT,
    secure: config.SMTP_SECURE,
    auth: {
      user: config.SMTP_USER,
      pass: config.SMTP_PASSWORD,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: `"${sanitizeHeader(config.SMTP_FROM_NAME)}" <${sanitizeHeader(config.SMTP_FROM_EMAIL)}>`,
      to: sanitizeHeader(payload.recipientEmail),
      subject: rendered.subject,
      text: rendered.text,
      html: rendered.html,
    });
    // Provider acceptance is NOT assumed to be final inbox delivery.
    return { status: 'PROVIDER_ACCEPTED', messageId: info.messageId };
  } catch (err) {
    return {
      status: 'FAILED',
      error: (err as Error)?.message ?? 'SMTP send failed',
    };
  }
}
