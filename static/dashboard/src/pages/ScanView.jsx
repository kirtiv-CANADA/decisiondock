// src/pages/ScanView.jsx
// MODULE 2 test page: run a scan and see decisions and findings as a list.
// Plain on purpose. Module 3 builds the real dashboard; this stays as a
// "Scan" debug tab.

import useFindings from '../hooks/useFindings.js';
import { FINDING_TYPES } from '../constants.js';

const TYPE_STYLE = {
  [FINDING_TYPES.CONFLICT]: 'bg-red-100 text-red-800',
  [FINDING_TYPES.MISSING_OWNER]: 'bg-amber-100 text-amber-800',
  [FINDING_TYPES.FORGOTTEN]: 'bg-slate-200 text-slate-800',
  [FINDING_TYPES.ALIGNED]: 'bg-green-100 text-green-800',
};

const TYPE_LABEL = {
  [FINDING_TYPES.CONFLICT]: 'Conflict',
  [FINDING_TYPES.MISSING_OWNER]: 'Missing owner',
  [FINDING_TYPES.FORGOTTEN]: 'Forgotten decision',
  [FINDING_TYPES.ALIGNED]: 'Aligned',
};

export default function ScanView() {
  const { findings, decisions, loading, scanning, error, scan } = useFindings();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={scan}
          disabled={scanning}
          className="rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          {scanning ? 'Scanning...' : 'Run scan'}
        </button>
        <p className="text-sm text-slate-600">
          Reads your Jira issues and Confluence decision pages, then compares them.
        </p>
      </div>

      {error && (
        <p className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          Could not complete: {error}
        </p>
      )}

      {loading && <p className="text-sm text-slate-500">Loading saved results...</p>}

      {!loading && findings.length === 0 && !error && (
        <p className="text-sm text-slate-600">
          No findings yet. Select Run scan. Decision pages need a "Decision:" line.
        </p>
      )}

      <section className="rounded-lg border border-slate-200 bg-white">
        <header className="border-b border-slate-200 px-4 py-3">
          <h2 className="text-base font-semibold">Findings ({findings.length})</h2>
        </header>
        <ul className="divide-y divide-slate-100">
          {findings.map((f) => (
            <li key={f.id} className="p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded px-2 py-0.5 text-xs font-semibold ${TYPE_STYLE[f.type] || ''}`}>
                  {TYPE_LABEL[f.type] || f.type}
                </span>
                <span className="text-sm font-medium">{f.title}</span>
                {f.reviewed && <span className="text-xs text-slate-500">Reviewed</span>}
              </div>
              <p className="mt-1 text-sm text-slate-600">{f.reason}</p>
              {f.issueKeys.length > 0 && (
                <p className="mt-1 text-xs text-slate-500">Issues: {f.issueKeys.join(', ')}</p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white">
        <header className="border-b border-slate-200 px-4 py-3">
          <h2 className="text-base font-semibold">Decisions found ({decisions.length})</h2>
        </header>
        <ul className="divide-y divide-slate-100">
          {decisions.map((d) => (
            <li key={d.id} className="p-4 text-sm">
              <p className="font-medium">{d.title}</p>
              <p className="mt-1 text-xs text-slate-500">
                {d.status} · {d.category || 'no category'} · value: {d.value} · owner:{' '}
                {d.owner || 'none'} · linked issues: {d.linkedIssueKeys.length}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
