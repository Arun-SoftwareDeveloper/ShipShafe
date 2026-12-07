import Link from 'next/link';
import { SearchX } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto my-16 ss-panel rounded-2xl p-8 text-center space-y-4">
      <div className="mx-auto h-11 w-11 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center">
        <SearchX className="h-5 w-5" aria-hidden="true" />
      </div>
      <h1 className="text-xl font-bold">Page Not Found (404)</h1>
      <p className="text-sm text-slate-400">
        We couldn&apos;t find the page you requested. Use the navigation menu or return to the
        Project Overview.
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400"
        >
          Return to Overview
        </Link>
      </div>
    </div>
  );
}
