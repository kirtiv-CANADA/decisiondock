// src/components/RecentActivity.jsx
// Real history entries from the backend. Nothing is invented.

import StateMessage from './StateMessage.jsx';
import { ACTION_LABELS } from '../utils/statusStyles.js';
import { formatDateTime } from '../utils/format.js';

export default function RecentActivity({ history, error }) {
  if (error) {
    return (
      <StateMessage kind="error" title="Could not load activity">
        {error}
      </StateMessage>
    );
  }
  if (!history.length) {
    return (
      <StateMessage kind="empty" title="No activity yet">
        Each scan you run is recorded here.
      </StateMessage>
    );
  }

  return (
    <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white">
      {history.slice(0, 8).map((h) => (
        <li key={h.id} className="p-4">
          <p className="text-sm font-semibold text-slate-900">
            {ACTION_LABELS[h.action] || h.action}
          </p>
          {h.detail && <p className="mt-0.5 text-sm text-slate-600">{h.detail}</p>}
          <p className="mt-1 text-xs text-slate-500">{formatDateTime(h.at)}</p>
        </li>
      ))}
    </ul>
  );
}
