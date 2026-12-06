// src/App.jsx
// App shell with tabs.
// Module 1: only the "Data" tab.
// Module 2: adds a "Scan" tab (one import + one entry in TABS).
// Module 3: adds "Dashboard" and makes it the default tab.

import { useState } from 'react';
import DataView from './pages/DataView.jsx';

const TABS = [
  { id: 'data', label: 'Data', component: DataView },
];

export default function App() {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const active = TABS.find((t) => t.id === activeId) || TABS[0];
  const ActiveView = active.component;

  return (
    <div className="mx-auto max-w-6xl p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">DecisionDock</h1>
        <p className="text-sm text-slate-600">
          Your team's decisions, connected to the work that depends on them.
        </p>
      </header>

      <nav className="mb-6 flex gap-1 border-b border-slate-200" aria-label="Sections">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveId(tab.id)}
            aria-current={tab.id === activeId ? 'page' : undefined}
            className={
              'px-4 py-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ' +
              (tab.id === activeId
                ? 'border-b-2 border-blue-700 text-blue-700'
                : 'text-slate-600 hover:text-slate-900')
            }
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <ActiveView />
    </div>
  );
}
