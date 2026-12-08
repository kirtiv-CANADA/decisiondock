// src/components/Sidebar.jsx
// Dark navy navigation. `items` = [{ id, label }], controlled by App.jsx.

import { LayoutDashboard, Database, ScanSearch, ShieldCheck } from 'lucide-react';

const ICONS = { dashboard: LayoutDashboard, data: Database, scan: ScanSearch };

export default function Sidebar({ items, activeId, onSelect }) {
  return (
    <aside className="bg-[#0b1f3f] text-slate-200 md:min-h-[680px] md:w-60 md:shrink-0">
      <div className="flex items-center gap-3 px-5 py-5">
        <ShieldCheck className="h-7 w-7 text-sky-400" aria-hidden="true" />
        <div>
          <p className="text-base font-bold leading-tight text-white">DecisionDock</p>
          <p className="text-xs text-slate-400">Decisions meet delivery</p>
        </div>
      </div>

      <nav aria-label="Main" className="flex gap-1 px-3 pb-3 md:flex-col">
        {items.map((item) => {
          const Icon = ICONS[item.id] || LayoutDashboard;
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              aria-current={active ? 'page' : undefined}
              className={
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ' +
                (active
                  ? 'bg-sky-500/20 text-white'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white')
              }
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
