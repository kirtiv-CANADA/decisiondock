// src/components/StatusBadge.jsx
import { styleFor } from '../utils/statusStyles.js';

export default function StatusBadge({ type }) {
  const s = styleFor(type);
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${s.badge}`}
    >
      {s.label}
    </span>
  );
}
