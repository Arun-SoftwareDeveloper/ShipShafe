import { z } from 'zod';

const PRIVATE_IPV4_PREFIXES = [
  /^10\./,
  /^127\./,
  /^169\.254\./,
  /^172\.(1[6-9]|2\d|3[0-1])\./,
  /^192\.168\./,
  /^0\./,
];

const BLOCKED_HOSTNAMES = new Set([
  'metadata.google.internal',
  'metadata.goog',
  '169.254.169.254',
  '::1',
  '[::1]',
]);

/**
 * Validates target URLs against SSRF vectors (cloud metadata, private networks).
 * Localhost is permitted only when `allowLocalTargets` is explicitly true.
 */
export function isSafeTargetUrl(rawUrl: string, allowLocalTargets = false): boolean {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return false;
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return false;
  }

  const host = parsed.hostname.toLowerCase();
  if (BLOCKED_HOSTNAMES.has(host)) {
    return false;
  }

  const isLocal = host === 'localhost' || host === '127.0.0.1';
  if (isLocal) {
    return allowLocalTargets;
  }

  for (const prefix of PRIVATE_IPV4_PREFIXES) {
    if (prefix.test(host)) {
      return false;
    }
  }

  return true;
}

export const registerSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128),
  name: z.string().min(2).max(100).trim(),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1),
});

export const updatePreferencesSchema = z.object({
  experienceMode: z.enum(['beginner', 'engineering']),
});

export const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const createWorkspaceSchema = z.object({
  name: z.string().min(2).max(80).trim(),
  slug: z.string().min(2).max(60).regex(slugRegex, 'Slug must be lowercase alphanumeric with hyphens'),
});

export const createProjectSchema = z.object({
  name: z.string().min(2).max(80).trim(),
  slug: z.string().min(2).max(60).regex(slugRegex, 'Slug must be lowercase alphanumeric with hyphens'),
  description: z.string().max(500).optional(),
  repositoryUrl: z
    .string()
    .url()
    .refine((u) => isSafeTargetUrl(u, false), 'Invalid or unsafe repository URL')
    .optional(),
  defaultBranch: z.string().min(1).max(100).default('main'),
});

export const createTargetUrlSchema = (allowLocalTargets: boolean) =>
  z
    .string()
    .url()
    .refine(
      (u) => isSafeTargetUrl(u, allowLocalTargets),
      'Target URL is blocked by SSRF security policy'
    );
