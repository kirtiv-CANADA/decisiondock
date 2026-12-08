// src/pages/DashboardView.jsx
// The main dashboard. It only arranges components and holds the UI state
// (filter, search, selected finding). Data comes from useDashboard.

import { useEffect, useMemo, useState } from 'react';
import useDashboard from '../hooks/useDashboard.js';
import DashboardHeader from '../components/DashboardHeader.jsx';
import SummaryCards from '../components/SummaryCards.jsx';
import FindingFilters from '../components/FindingFilters.jsx';
import FindingsOverview from '../components/FindingsOverview.jsx';
import EvidencePanel from '../components/EvidencePanel.jsx';
import DecisionOverview from '../components/DecisionOverview.jsx';
import RecentActivity from '../components/RecentActivity.jsx';
import StateMessage from '../components/StateMessage.jsx';

export default function DashboardView() {
  const d = useDashboard();
  const [type, setType] = useState('ALL');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const decisionsById = useMemo(
    () => Object.fromEntries(d.decisions.map((x) => [x.id, x])),
    [d.decisions]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return d.findings.filter((f) => {
      if (type !== 'ALL' && f.type !== type) return false;
      if (!q) return true;
      const decision = decisionsById[f.decisionId];
      const text = [f.title, f.reason, (f.issueKeys || []).join(' '), decision?.value, decision?.title]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });
  }, [d.findings, type, query, decisionsById]);

  // forget the selection if that finding no longer exists after a scan
  useEffect(() => {
    if (selectedId && !d.findings.some((f) => f.id === selectedId)) setSelectedId(null);
  }, [d.findings, selectedId]);

  // clicking a summary card filters by that type; clicking again clears it
  const toggleType = (t) => setType((current) => (current === t ? 'ALL' : t));

  const firstLoad = d.loading && d.findings.length === 0 && d.decisions.length === 0;

  return (
    <div className="space-y-6">
      <DashboardHeader
        lastScanAt={d.lastScanAt}
        loading={d.loading}
        scanning={d.scanning}
        onRefresh={d.refresh}
        onScan={d.scan}
      />

      {d.error && (
        <StateMessage kind="error" title="Something went wrong">
          {d.error}
        </StateMessage>
      )}

      {firstLoad ? (
        <StateMessage kind="loading" title="Loading dashboard..." />
      ) : (
        <>
          <SummaryCards
            totalDecisions={d.totalDecisions}
            counts={d.counts}
            activeType={type}
            onSelectType={toggleType}
          />

          <div className="grid gap-6 lg:grid-cols-5">
            <section aria-label="Findings" className="space-y-4 lg:col-span-3">
              <h2 className="text-lg font-semibold text-slate-900">Findings</h2>
              <FindingFilters
                type={type}
                onTypeChange={setType}
                query={query}
                onQueryChange={setQuery}
                counts={d.counts}
                total={d.findings.length}
              />
              <FindingsOverview
                findings={visible}
                totalCount={d.findings.length}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            </section>

            <section aria-label="Evidence" className="space-y-4 lg:col-span-2">
              <h2 className="text-lg font-semibold text-slate-900">Evidence</h2>
              <EvidencePanel
                findingId={selectedId}
                version={d.lastScanAt}
                onClose={() => setSelectedId(null)}
              />
            </section>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <section aria-label="Decisions" className="space-y-4 lg:col-span-2">
              <h2 className="text-lg font-semibold text-slate-900">Decisions</h2>
              <DecisionOverview decisions={d.decisions} />
            </section>
            <section aria-label="Recent activity" className="space-y-4">
              <h2 className="text-lg font-semibold text-slate-900">Recent activity</h2>
              <RecentActivity history={d.history} error={d.historyError} />
            </section>
          </div>
        </>
      )}
    </div>
  );
}
