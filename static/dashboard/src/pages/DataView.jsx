// src/pages/DataView.jsx
// MODULE 1 page: shows real Jira issues and Confluence pages.
// Purpose: prove the whole chain works
// (Jira/Confluence -> atlassianClient -> resolver -> bridge -> screen).
// Stays in the app as a "Debug" tab in later modules.

import { useEffect, useState } from 'react';
import { router } from '@forge/bridge';
import { getIssues, getPages } from '../api/bridge.js';

function OpenLink({ url, children }) {
  if (!url) return null;
  return (
    <button
      type="button"
      onClick={() => router.open(url)}
      className="text-sm font-medium text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
    >
      {children}
    </button>
  );
}

function Section({ title, count, state, error, children }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white">
      <header className="flex items-baseline justify-between border-b border-slate-200 px-4 py-3">
        <h2 className="text-base font-semibold">{title}</h2>
        {state === 'ready' && <span className="text-sm text-slate-500">{count} found</span>}
      </header>
      <div className="p-4">
        {state === 'loading' && <p className="text-sm text-slate-500">Loading...</p>}
        {state === 'error' && (
          <p className="text-sm text-red-700">Could not load: {error}</p>
        )}
        {state === 'ready' && count === 0 && (
          <p className="text-sm text-slate-500">
            Nothing here yet. Create some data in your Atlassian site and reload.
          </p>
        )}
        {state === 'ready' && count > 0 && children}
      </div>
    </section>
  );
}

export default function DataView() {
  const [issues, setIssues] = useState({ state: 'loading', data: [], error: '' });
  const [pages, setPages] = useState({ state: 'loading', data: [], error: '' });

  useEffect(() => {
    getIssues()
      .then((data) => setIssues({ state: 'ready', data, error: '' }))
      .catch((e) => setIssues({ state: 'error', data: [], error: e.message }));

    getPages()
      .then((data) => setPages({ state: 'ready', data, error: '' }))
      .catch((e) => setPages({ state: 'error', data: [], error: e.message }));
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Section
        title="Jira issues"
        count={issues.data.length}
        state={issues.state}
        error={issues.error}
      >
        <ul className="divide-y divide-slate-100">
          {issues.data.map((issue) => (
            <li key={issue.id} className="py-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium">
                    <span className="text-slate-500">{issue.key}</span> {issue.summary}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {issue.status || 'No status'} · {issue.assignee || 'Unassigned'}
                  </p>
                  {issue.description && (
                    <p className="mt-1 line-clamp-2 text-sm text-slate-600">
                      {issue.description}
                    </p>
                  )}
                </div>
                <OpenLink url={issue.url}>Open</OpenLink>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Confluence pages"
        count={pages.data.length}
        state={pages.state}
        error={pages.error}
      >
        <ul className="divide-y divide-slate-100">
          {pages.data.map((page) => (
            <li key={page.id} className="py-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium">{page.title}</p>
                  <p className="mt-1 text-xs text-slate-500">Space: {page.spaceKey || 'unknown'}</p>
                  {page.body && (
                    <p className="mt-1 line-clamp-3 whitespace-pre-line text-sm text-slate-600">
                      {page.body}
                    </p>
                  )}
                </div>
                <OpenLink url={page.url}>Open</OpenLink>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
