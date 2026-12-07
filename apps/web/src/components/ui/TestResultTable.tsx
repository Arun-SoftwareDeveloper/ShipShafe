'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { TestStatusBadge, type TestStatus } from './StatusAndOrigin';

export interface TestResultRow {
  id: string;
  suite: string;
  name: string;
  durationMs: number;
  status: TestStatus;
  environment: string;
}

export function TestResultTable({ rows }: { rows: TestResultRow[] }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | TestStatus>('all');

  const filtered = rows.filter((r) => {
    const matchesQuery =
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.suite.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  return (
    <div className="ss-panel rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-800/70 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-xs">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tests or suites..."
            aria-label="Filter tests or suites"
            className="w-full ss-inset pl-9 pr-3 py-1.5 rounded-lg text-xs focus-visible:outline-2 focus-visible:outline-emerald-400"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | TestStatus)}
          aria-label="Filter by test status"
          className="ss-inset px-3 py-1.5 rounded-lg text-xs"
        >
          <option value="all">All Statuses</option>
          <option value="passed">Passed</option>
          <option value="failed">Failed</option>
          <option value="warning">Warning</option>
          <option value="running">Running</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-800/70 text-slate-400">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Test Case</th>
              <th scope="col" className="px-4 py-3 font-medium">Suite</th>
              <th scope="col" className="px-4 py-3 font-medium">Environment</th>
              <th scope="col" className="px-4 py-3 font-medium">Duration</th>
              <th scope="col" className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-slate-400">
                  No matching test results.
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr key={row.id} className="hover:bg-slate-800/20">
                  <td className="px-4 py-3 font-medium">{row.name}</td>
                  <td className="px-4 py-3 text-slate-400">{row.suite}</td>
                  <td className="px-4 py-3 text-slate-400">{row.environment}</td>
                  <td className="px-4 py-3 font-mono tabular-nums text-slate-300">
                    {row.durationMs}ms
                  </td>
                  <td className="px-4 py-3">
                    <TestStatusBadge status={row.status} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
