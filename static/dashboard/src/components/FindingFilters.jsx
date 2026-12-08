// src/components/FindingFilters.jsx
// Type filter buttons + search box. The filtering itself happens in
// DashboardView on the data that is already loaded.

import { Search } from 'lucide-react';
import { TYPE_ORDER, styleFor } from '../utils/statusStyles.js';

export default function FindingFilters({ type, onTypeChange, query, onQueryChange, counts, total }) {
  const options = [
    { id: 'ALL', label: 'All', count: total },
    ...TYPE_ORDER.map((t) => ({ id: t, label: styleFor(t).label, count: counts[t] ?? 0 })),
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter findings by type">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => onTypeChange(o.id)}
            aria-pressed={type === o.id}
            className={
              'rounded-full border px-3 py-1 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ' +
              (type === o.id
                ? 'border-blue-700 bg-blue-700 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50')
            }
          >
            {o.label} ({o.count})
          </button>
        ))}
      </div>

      <label className="relative block">
        <span className="sr-only">Search findings</span>
        <Search
          className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search by decision, issue key or technology"
          className="w-full rounded-md border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        />
      </label>
    </div>
  );
}
