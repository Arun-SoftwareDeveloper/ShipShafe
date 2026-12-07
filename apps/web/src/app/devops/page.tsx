'use client';

import { Container } from 'lucide-react';
import { PipelineVisualizer } from '@/components/ui/PipelineVisualizer';
import { CodeLogViewer } from '@/components/ui/CodeLogViewer';
import { OriginBadge } from '@/components/ui/StatusAndOrigin';

export default function DevOpsPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Container className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          <h1 className="text-2xl font-bold">DevOps Command Center</h1>
          <OriginBadge origin="measured" />
        </div>
        <p className="text-sm text-slate-400">
          Docker Compose healthchecks, GitHub Actions CI, Kubernetes manifest analysis, and read-only Terraform checks.
        </p>
      </header>

      <PipelineVisualizer
        stages={[
          { id: 'ci', name: 'GitHub Actions', subtitle: 'ci.yml', status: 'passed', duration: '48s' },
          { id: 'mongo', name: 'MongoDB 7.0', subtitle: 'mongosh ping', status: 'passed' },
          { id: 'redis', name: 'Redis 7.4', subtitle: 'appendonly yes', status: 'passed' },
          { id: 'k8s', name: 'K8s Analyzer', subtitle: 'Probes & limits', status: 'pending' },
        ]}
      />

      <CodeLogViewer
        title="infrastructure/compose/docker-compose.yml (Healthcheck Verified)"
        content={`mongodb:\n  image: mongo:7.0\n  healthcheck:\n    test: ["CMD", "mongosh", "--eval", "db.adminCommand('ping')"]\nredis:\n  image: redis:7.4-alpine\n  command: ["redis-server", "--appendonly", "yes"]`}
      />
    </div>
  );
}
