// src/components/DecisionOverview.jsx
// Table of the decisions found on Confluence pages.

import StateMessage from './StateMessage.jsx';
import { openLink } from '../utils/openLink.js';

export default function DecisionOverview({ decisions }) {
  if (!decisions.length) {
    return (
      <StateMessage kind="empty" title="No decisions found">
        Add a Confluence page with a "Decision:" line, then run a scan.
      </StateMessage>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
          <tr>
            <th scope="col" className="px-4 py-2 font-semibold">Decision</th>
            <th scope="col" className="px-4 py-2 font-semibold">Status</th>
            <th scope="col" className="px-4 py-2 font-semibold">Category</th>
            <th scope="col" className="px-4 py-2 font-semibold">Technology</th>
            <th scope="col" className="px-4 py-2 font-semibold">Owner</th>
            <th scope="col" className="px-4 py-2 font-semibold">Linked issues</th>
            <th scope="col" className="px-4 py-2 font-semibold"><span className="sr-only">Source</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {decisions.map((d) => (
            <tr key={d.id}>
              <td className="px-4 py-3 font-medium text-slate-900">{d.title}</td>
              <td className="px-4 py-3">
                <span
                  className={
                    'rounded px-2 py-0.5 text-xs font-semibold ' +
                    (d.status === 'approved'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-slate-100 text-slate-700')
                  }
                >
                  {d.status}
                </span>
              </td>
              <td className="px-4 py-3 text-slate-700">{d.category || '-'}</td>
              <td className="px-4 py-3 text-slate-700">{d.value || '-'}</td>
              <td className="px-4 py-3">
                {d.owner ? (
                  <span className="text-slate-700">{d.owner}</span>
                ) : (
                  <span className="font-medium text-amber-800">Unassigned</span>
                )}
              </td>
              <td className="px-4 py-3 text-slate-700">
                {d.linkedIssueKeys?.length ? d.linkedIssueKeys.join(', ') : '-'}
              </td>
              <td className="px-4 py-3">
                {d.sourceUrl && (
                  <button
                    type="button"
                    onClick={() => openLink(d.sourceUrl)}
                    className="text-sm font-medium text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                  >
                    Open page
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
