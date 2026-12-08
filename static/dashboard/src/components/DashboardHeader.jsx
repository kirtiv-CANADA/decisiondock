// src/components/DashboardHeader.jsx
import { RefreshCw, ScanSearch } from 'lucide-react';
import { formatDateTime } from '../utils/format.js';

export default function DashboardHeader({ lastScanAt, loading, scanning, onRefresh, onScan }) {
  const last = formatDateTime(lastScanAt);
  return (
    <header className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-600">
          Your team's decisions, connected to the work that depends on them.
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {last ? `Last scan: ${last}` : 'No scan has been run yet.'}
        </p>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading || scanning}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          Refresh
        </button>
        <button
          type="button"
          onClick={onScan}
          disabled={scanning}
          className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <ScanSearch className="h-4 w-4" aria-hidden="true" />
          {scanning ? 'Scanning...' : 'Run scan'}
        </button>
      </div>
    </header>
  );
}
