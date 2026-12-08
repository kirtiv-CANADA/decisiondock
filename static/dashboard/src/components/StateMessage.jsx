// src/components/StateMessage.jsx
// Loading, empty and error messages in one component.
// kind: 'loading' | 'empty' | 'error'

export default function StateMessage({ kind = 'empty', title, children, action }) {
  const tone =
    kind === 'error'
      ? 'border-red-200 bg-red-50 text-red-900'
      : 'border-slate-200 bg-white text-slate-700';
  return (
    <div
      role={kind === 'error' ? 'alert' : 'status'}
      className={`rounded-lg border p-6 text-center ${tone}`}
    >
      {kind === 'loading' && (
        <div
          className="mx-auto mb-3 h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-blue-700"
          aria-hidden="true"
        />
      )}
      {title && <p className="text-sm font-semibold">{title}</p>}
      {children && <p className="mt-1 text-sm">{children}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
