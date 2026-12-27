// UI Helper Components — mirrors design system from original HTML

export function GradText({ children }) {
  return (
    <span className="grad-text">{children}</span>
  );
}

export function Badge({ children, color = 'default', small = false }) {
  const map = {
    green:   'bg-emerald-50 text-emerald-600 border-emerald-200',
    gold:    'bg-amber-50 text-amber-600 border-amber-200',
    red:     'bg-red-50 text-red-600 border-red-200',
    blue:    'bg-blue-50 text-blue-600 border-blue-200',
    default: 'bg-blue-50 text-blue-600 border-blue-200',
  };
  const cls = map[color] || map.default;
  return (
    <span
      className={`border rounded-full font-semibold tracking-wide inline-block ${cls} ${
        small ? 'text-[11px] px-2 py-0.5' : 'text-xs px-3 py-1'
      }`}
    >
      {children}
    </span>
  );
}

export function PrimaryBtn({ children, onClick, disabled, block, className = '' }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-5 py-2.5 rounded-lg text-sm font-semibold text-white tracking-wide transition-all duration-200
        bg-gradient-to-r from-blue-600 to-sky-500
        hover:from-blue-700 hover:to-sky-600 hover:shadow-btn-hover hover:-translate-y-px
        disabled:opacity-45 disabled:cursor-not-allowed
        shadow-btn
        ${block ? 'w-full' : ''}
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export function OutlineBtn({ children, onClick, disabled, block, className = '' }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-5 py-2.5 rounded-lg text-sm font-semibold text-blue-600 border border-blue-200
        hover:bg-blue-50 transition-all duration-200
        disabled:opacity-45 disabled:cursor-not-allowed
        ${block ? 'w-full' : ''}
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export function Card({ children, hover = false, onClick, className = '', style = {} }) {
  return (
    <div
      onClick={onClick}
      style={style}
      className={`
        bg-white border border-[rgba(0,0,0,0.08)] rounded-2xl p-5 shadow-card transition-all duration-200
        ${hover ? 'hover:shadow-card-lg hover:-translate-y-1 cursor-pointer' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export function Spinner() {
  return (
    <div className="flex items-center justify-center py-8">
      <div className="w-10 h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
    </div>
  );
}

export function ProgressBar({ value, color = 'blue' }) {
  return (
    <div className="h-1.5 bg-bg3 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{
          width: `${value}%`,
          background: 'linear-gradient(90deg,#2563eb,#0ea5e9)',
        }}
      />
    </div>
  );
}
