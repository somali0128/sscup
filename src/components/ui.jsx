import { KIND_LABELS, getActivityKind, getStatusLabel } from '../lib/activities';

// Visual language shared with the hero: deep navy, faint grid, mint + yellow accents.

export function ArrowIcon({ className = 'h-5 w-5' }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export function ExternalIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5h5v5m0-5-8 8M19 14v5H5V5h5" />
    </svg>
  );
}

export function CalendarIcon({ className = 'h-4 w-4' }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3M5 11h14M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z" />
    </svg>
  );
}

export function SectionShell({ id, tone = 'base', children, className = '' }) {
  const background = tone === 'deep' ? 'bg-[#05121f]' : 'bg-[#071827]';
  return (
    <section id={id} className={`relative isolate overflow-hidden ${background} py-16 text-white sm:py-24 ${className}`}>
      <div aria-hidden="true" className="section-grid absolute inset-0 -z-10 opacity-20" />
      {children}
    </section>
  );
}

export function SectionHeader({ kicker, title, description, aside }) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#66f5d1]">
          <i aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#ffdc55]" />
          {kicker}
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] sm:text-[2.6rem]">{title}</h2>
        {description && <p className="mt-3 max-w-2xl text-slate-400">{description}</p>}
      </div>
      {aside}
    </div>
  );
}

const kindStyles = {
  tournament: 'border-[#ffdc55]/35 text-[#ffdc55]',
  collab: 'border-[#66f5d1]/35 text-[#8fffe4]',
};

export function KindTag({ activity, className = '' }) {
  const kind = getActivityKind(activity);
  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold tracking-wider ${kindStyles[kind]} ${className}`}>
      {KIND_LABELS[kind]}
    </span>
  );
}

const statusStyles = {
  征集中: 'border-[#ffdc55]/50 bg-[#ffdc55] text-[#091722]',
  已完赛: 'border-white/15 bg-white/[0.07] text-slate-300',
};

export function StatusPill({ status, className = '' }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold tracking-wide ${statusStyles[status] || 'border-[#66f5d1]/40 bg-[#66f5d1]/15 text-[#8fffe4]'} ${className}`}>
      {getStatusLabel(status)}
    </span>
  );
}
