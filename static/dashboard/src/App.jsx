// src/App.jsx
// App shell: dark sidebar + the active page.
// Module 1: Data page.  Module 2: Scan page.
// Module 3: Dashboard page (default) and the sidebar.

import { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import DashboardView from './pages/DashboardView.jsx';
import DataView from './pages/DataView.jsx';
import ScanView from './pages/ScanView.jsx';

const VIEWS = [
  { id: 'dashboard', label: 'Dashboard', component: DashboardView },
  { id: 'data', label: 'Data', component: DataView },
  { id: 'scan', label: 'Scan', component: ScanView },
];

export default function App() {
  const [activeId, setActiveId] = useState(VIEWS[0].id);
  const active = VIEWS.find((v) => v.id === activeId) || VIEWS[0];
  const ActiveView = active.component;

  return (
    <div className="flex min-h-[680px] flex-col md:flex-row">
      <Sidebar
        items={VIEWS.map(({ id, label }) => ({ id, label }))}
        activeId={active.id}
        onSelect={setActiveId}
      />
      <main className="min-w-0 flex-1 p-6">
        {active.id !== 'dashboard' && (
          <h1 className="mb-6 text-2xl font-bold text-slate-900">{active.label}</h1>
        )}
        <ActiveView />
      </main>
    </div>
  );
}
