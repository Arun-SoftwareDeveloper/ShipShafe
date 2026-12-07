import fs from 'node:fs';
import path from 'node:path';

export interface RepoAnalysisReport {
  rootPath: string;
  totalFiles: number;
  totalLines: number;
  frameworks: string[];
  dependencies: string[];
  apiRoutes: Array<{ method: string; path: string; file: string }>;
  databaseModels: Array<{ name: string; file: string }>;
  techDebtFindings: Array<{ severity: 'medium' | 'low'; message: string; file: string }>;
  analyzedAt: string;
}

const SKIP_DIRS = new Set(['node_modules', '.next', 'dist', 'coverage', '.git']);
const CODE_EXTS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs']);

const KNOWN_TECH: Array<[string, string]> = [
  ['next', 'Next.js'],
  ['react', 'React'],
  ['express', 'Express.js'],
  ['mongoose', 'MongoDB / Mongoose'],
  ['bullmq', 'BullMQ'],
  ['ioredis', 'Redis (ioredis)'],
  ['vitest', 'Vitest'],
  ['playwright', 'Playwright'],
  ['zod', 'Zod'],
  ['tailwindcss', 'Tailwind CSS'],
  ['nodemailer', 'Nodemailer'],
];

/**
 * Performs read-only static inspection of a repository directory without executing untrusted code.
 */
export function analyzeRepositoryStatic(targetDir: string): RepoAnalysisReport {
  const resolvedRoot = path.resolve(targetDir);
  if (!fs.existsSync(resolvedRoot) || !fs.statSync(resolvedRoot).isDirectory()) {
    throw new Error(`Repository path does not exist or is not a directory: ${resolvedRoot}`);
  }

  const deps = new Set<string>();
  const apiRoutes: RepoAnalysisReport['apiRoutes'] = [];
  const databaseModels: RepoAnalysisReport['databaseModels'] = [];
  const techDebtFindings: RepoAnalysisReport['techDebtFindings'] = [];
  let totalFiles = 0;
  let totalLines = 0;

  function walk(dir: string) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (SKIP_DIRS.has(entry.name)) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }

      const rel = path.relative(resolvedRoot, full).replace(/\\/g, '/');
      if (entry.name === 'package.json') {
        try {
          const pkg = JSON.parse(fs.readFileSync(full, 'utf8')) as {
            dependencies?: Record<string, string>;
            devDependencies?: Record<string, string>;
          };
          for (const k of Object.keys(pkg.dependencies ?? {})) deps.add(k);
          for (const k of Object.keys(pkg.devDependencies ?? {})) deps.add(k);
        } catch {
          techDebtFindings.push({
            severity: 'medium',
            message: 'Malformed package.json could not be parsed',
            file: rel,
          });
        }
        continue;
      }

      const ext = path.extname(entry.name);
      if (!CODE_EXTS.has(ext)) continue;

      totalFiles += 1;
      const content = fs.readFileSync(full, 'utf8');
      const lines = content.split(/\r?\n/);
      totalLines += lines.length;

      // Discover Express router endpoints
      const routeRegex = /router\.(get|post|put|patch|delete)\(\s*['"`]([^'"`]+)['"`]/g;
      let m: RegExpExecArray | null;
      while ((m = routeRegex.exec(content)) !== null) {
        apiRoutes.push({ method: m[1].toUpperCase(), path: m[2], file: rel });
      }

      // Discover Mongoose models
      const modelRegex = /mongoose\.model(?:<[^>]+>)?\(\s*['"`]([^'"`]+)['"`]/g;
      while ((m = modelRegex.exec(content)) !== null) {
        databaseModels.push({ name: m[1], file: rel });
      }

      // Flag TODO/FIXME markers
      if (/\b(TODO|FIXME)\b/.test(content)) {
        techDebtFindings.push({
          severity: 'low',
          message: 'Contains TODO/FIXME marker',
          file: rel,
        });
      }
    }
  }

  walk(resolvedRoot);

  const frameworks = KNOWN_TECH.filter(([pkg]) => deps.has(pkg)).map(([, label]) => label);

  return {
    rootPath: resolvedRoot,
    totalFiles,
    totalLines,
    frameworks,
    dependencies: Array.from(deps).sort(),
    apiRoutes,
    databaseModels,
    techDebtFindings,
    analyzedAt: new Date().toISOString(),
  };
}
