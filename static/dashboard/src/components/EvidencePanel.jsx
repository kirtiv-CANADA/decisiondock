// src/components/EvidencePanel.jsx
// The proof behind a finding: the decision, the Confluence page it came
// from, and the Jira issues involved. Loaded through useEvidence.

import { X, ExternalLink } from 'lucide-react';
import useEvidence from '../hooks/useEvidence.js';
import StatusBadge from './StatusBadge.jsx';
import StateMessage from './StateMessage.jsx';
import { openLink } from '../utils/openLink.js';

function LinkButton({ url, children }) {
  if (!url) return null;
  return (
    <button
      type="button"
      onClick={() => openLink(url)}
      className="inline-flex items-center gap-1 rounded text-sm font-medium text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      {children}
      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}

export default function EvidencePanel({ findingId, version, onClose }) {
  const { evidence, loading, error } = useEvidence(findingId, version);

  if (!findingId) {
    return (
      <StateMessage kind="empty" title="Select a finding">
        Choose a finding on the left to see the decision and the Jira issues behind it.
      </StateMessage>
    );
  }
  if (loading) return <StateMessage kind="loading" title="Loading evidence..." />;
  if (error) {
    return (
      <StateMessage kind="error" title="Could not load evidence">
        {error}
      </StateMessage>
    );
  }
  if (!evidence) return null;

  const { finding, decision, page, issues } = evidence;

  return (
    <section aria-label="Evidence" className="rounded-xl border border-slate-200 bg-white">
      <header className="flex items-start justify-between gap-3 border-b border-slate-200 p-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge type={finding.type} />
            <h2 className="text-base font-semibold text-slate-900">{finding.title}</h2>
          </div>
          <p className="mt-1 text-sm text-slate-600">{finding.reason}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close evidence"
          className="rounded p-1 text-slate-500 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </header>

      <div className="space-y-5 p-4">
        {decision && (
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Decision</h3>
            <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              <dt className="text-slate-500">Status</dt>
              <dd className="text-slate-900">{decision.status}</dd>
              <dt className="text-slate-500">Technology</dt>
              <dd className="text-slate-900">{decision.value || '-'}</dd>
              <dt className="text-slate-500">Category</dt>
              <dd className="text-slate-900">{decision.category || '-'}</dd>
              <dt className="text-slate-500">Owner</dt>
              <dd className={decision.owner ? 'text-slate-900' : 'font-medium text-amber-800'}>
                {decision.owner || 'Unassigned'}
              </dd>
            </dl>
          </div>
        )}

        {page && (
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Confluence source
            </h3>
            <div className="mt-2 flex items-start justify-between gap-3">
              <p className="text-sm font-medium text-slate-900">{page.title}</p>
              <LinkButton url={page.url}>Open page</LinkButton>
            </div>
            {page.excerpt ? (
              <pre className="mt-2 whitespace-pre-wrap rounded-md bg-slate-50 p-3 font-sans text-sm text-slate-700">
                {page.excerpt}
              </pre>
            ) : (
              <p className="mt-2 text-sm text-slate-500">The page text could not be loaded.</p>
            )}
          </div>
        )}

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Jira issues ({issues.length})
          </h3>
          {issues.length === 0 ? (
            <p className="mt-2 text-sm text-slate-500">No Jira issue is involved in this finding.</p>
          ) : (
            <ul className="mt-2 space-y-3">
              {issues.map((issue) => (
                <li key={issue.key} className="rounded-md border border-slate-200 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium text-slate-900">
                      <span className="text-slate-500">{issue.key}</span>{' '}
                      {issue.summary || 'Issue details unavailable'}
                    </p>
                    <LinkButton url={issue.url}>Open</LinkButton>
                  </div>
                  {(issue.status || issue.assignee) && (
                    <p className="mt-1 text-xs text-slate-500">
                      {issue.status || 'No status'} · {issue.assignee || 'Unassigned'}
                    </p>
                  )}
                  {issue.description && (
                    <p className="mt-1 text-sm text-slate-600">{issue.description}</p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
