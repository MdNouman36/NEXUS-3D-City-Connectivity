export default function PanelShell({ icon: Icon, title, subtitle, action, children }) {
  return (
    <div className="flex flex-col gap-4 p-4">
      <header className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          {Icon && (
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
              <Icon size={16} />
            </span>
          )}
          <div>
            <h2 className="font-display text-[11.5px] uppercase tracking-[0.2em] text-slate-100">
              {title}
            </h2>
            {subtitle && <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{subtitle}</p>}
          </div>
        </div>
        {action}
      </header>
      {children}
    </div>
  );
}