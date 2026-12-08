// src/components/SummaryCards.jsx
// Five cards with REAL counts. The four finding cards filter the list below.

import { ListChecks, AlertTriangle, UserX, FileQuestion, CheckCircle2 } from 'lucide-react';
import { FINDING_TYPES } from '../constants.js';
import { styleFor } from '../utils/statusStyles.js';

const CARDS = [
  { type: FINDING_TYPES.CONFLICT, title: 'Conflicts', Icon: AlertTriangle },
  { type: FINDING_TYPES.MISSING_OWNER, title: 'Missing owners', Icon: UserX },
  { type: FINDING_TYPES.FORGOTTEN, title: 'Forgotten decisions', Icon: FileQuestion },
  { type: FINDING_TYPES.ALIGNED, title: 'Aligned decisions', Icon: CheckCircle2 },
];

export default function SummaryCards({ totalDecisions, counts, activeType, onSelectType }) {
  return (
    <section aria-label="Summary" className="grid grid-cols-2 gap-4 lg:grid-cols-5">
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-blue-100 p-2 text-blue-700">
            <ListChecks className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="text-sm font-medium text-slate-600">Total decisions</p>
        </div>
        <p className="mt-3 text-3xl font-bold text-slate-900">{totalDecisions}</p>
      </div>

      {CARDS.map(({ type, title, Icon }) => {
        const s = styleFor(type);
        const active = activeType === type;
        return (
          <button
            key={type}
            type="button"
            onClick={() => onSelectType(type)}
            aria-pressed={active}
            className={
              'rounded-xl border border-slate-200 bg-white p-4 text-left hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ' +
              (active ? `ring-2 ${s.active}` : '')
            }
          >
            <div className="flex items-center gap-3">
              <span className={`rounded-lg p-2 ${s.icon}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="text-sm font-medium text-slate-600">{title}</p>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900">{counts[type] ?? 0}</p>
          </button>
        );
      })}
    </section>
  );
}
