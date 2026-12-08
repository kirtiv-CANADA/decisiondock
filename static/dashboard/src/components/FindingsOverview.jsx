// src/components/FindingsOverview.jsx
// The list of findings. Selecting one opens its evidence.

import StatusBadge from './StatusBadge.jsx';
import StateMessage from './StateMessage.jsx';
import { styleFor } from '../utils/statusStyles.js';

export default function FindingsOverview({ findings, totalCount, selectedId, onSelect }) {
  if (totalCount === 0) {
    return (
      <StateMessage kind="empty" title="No findings yet">
        Select Run scan. Decision pages need a "Decision:" line.
      </StateMessage>
    );
  }
  if (findings.length === 0) {
    return (
      <StateMessage kind="empty" title="No findings match">
        Try another filter or a different search.
      </StateMessage>
    );
  }

  return (
    <ul className="space-y-2">
      {findings.map((f) => {
        const selected = f.id === selectedId;
        return (
          <li key={f.id}>
            <button
              type="button"
              onClick={() => onSelect(f.id)}
              aria-pressed={selected}
              className={
                `w-full rounded-lg border border-l-4 bg-white p-4 text-left hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${styleFor(f.type).bar} ` +
                (selected ? 'border-blue-600 ring-1 ring-blue-600' : 'border-slate-200')
              }
            >
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge type={f.type} />
                <span className="text-sm font-semibold text-slate-900">{f.title}</span>
                {f.reviewed && (
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600">
                    Reviewed
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-slate-600">{f.reason}</p>
              {f.issueKeys?.length > 0 && (
                <p className="mt-1 text-xs text-slate-500">Issues: {f.issueKeys.join(', ')}</p>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
