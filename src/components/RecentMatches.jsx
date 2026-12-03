import { formatActivityDate, getActivityActions, getActivityDate, getActivityImage, isUpcoming } from '../lib/activities';
import { darkCard, focusRing, linkProps } from '../lib/site';
import {
  ArrowIcon,
  CalendarIcon,
  ExternalIcon,
  KindTag,
  SectionHeader,
  SectionShell,
  StatusPill,
} from './ui';

function FeaturedActivity({ activity }) {
  if (!activity) {
    return (
      <div className={`${darkCard} flex min-h-80 items-center justify-center border-dashed p-8 text-center text-slate-400`}>
        新活动正在筹备，敬请期待。
      </div>
    );
  }

  const { primary, secondary } = getActivityActions(activity);
  const image = getActivityImage(activity);

  return (
    <article className="relative isolate min-h-[25rem] overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#0d2437] p-6 shadow-[0_35px_90px_rgba(0,0,0,0.35)] sm:p-8">
      {image ? (
        <>
          <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0d2437] via-[#0d2437]/85 to-[#0d2437]/10" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0d2437] via-transparent to-[#0d2437]/40" />
        </>
      ) : (
        <>
          <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_90%_10%,rgba(0,214,180,0.28),transparent_40%),radial-gradient(circle_at_0%_100%,rgba(19,118,255,0.35),transparent_48%)]" />
          <div aria-hidden="true" className="section-grid absolute inset-0 -z-10 opacity-30" />
          <div aria-hidden="true" className="absolute -right-5 top-6 -z-10 text-[7rem] font-black leading-none text-white/[0.05] sm:text-[9rem]">S&amp;S</div>
        </>
      )}

      <div className="flex h-full min-h-[21rem] flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#8fffe4]">
            {isUpcoming(activity) ? 'Up next' : 'Latest event'}
          </span>
          <div className="flex items-center gap-2">
            <KindTag activity={activity} />
            <StatusPill status={activity.status} />
          </div>
        </div>

        <div className="mt-auto max-w-2xl pt-16">
          <div className="inline-flex items-center gap-2 text-sm text-slate-300">
            <CalendarIcon />
            <time dateTime={getActivityDate(activity) || undefined}>{formatActivityDate(activity)}</time>
          </div>
          <h3 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">{activity.title}</h3>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">{activity.description}</p>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            {secondary ? (
              <a
                href={secondary.href}
                {...linkProps(secondary.href)}
                className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#66f5d1] transition hover:text-[#ffdc55] ${focusRing}`}
              >
                {secondary.label}
                <ExternalIcon />
              </a>
            ) : (
              <span className="hidden font-mono text-xs uppercase tracking-[0.2em] text-[#66f5d1] sm:block">Play · Meet · Enjoy</span>
            )}
            {primary ? (
              <a
                href={primary.href}
                {...linkProps(primary.href)}
                className={`group/action inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#ffdc55] px-5 py-3 font-bold text-[#091722] shadow-[0_12px_40px_rgba(255,220,85,0.18)] transition hover:-translate-y-0.5 hover:bg-[#ffe57e] ${focusRing}`}
              >
                {primary.label}
                <span className="transition-transform group-hover/action:translate-x-1"><ArrowIcon /></span>
              </a>
            ) : (
              <span className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 px-5 py-3 font-bold text-slate-300">
                敬请期待
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function CompactActivity({ activity }) {
  const { primary, secondary } = getActivityActions(activity);
  const link = primary || secondary;

  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <StatusPill status={activity.status} className="px-2.5 text-[11px]" />
          <KindTag activity={activity} />
        </div>
        {link && <ArrowIcon className="h-4 w-4 text-slate-500 transition group-hover:translate-x-1 group-hover:text-[#ffdc55]" />}
      </div>
      <h4 className="mt-5 text-lg font-black leading-snug text-white">{activity.title}</h4>
      <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
        <CalendarIcon />
        <time dateTime={getActivityDate(activity) || undefined}>{formatActivityDate(activity)}</time>
      </div>
    </>
  );

  return link ? (
    <a
      href={link.href}
      {...linkProps(link.href)}
      className={`${darkCard} group block p-5 transition hover:-translate-y-1 hover:border-[#66f5d1]/35 hover:bg-white/[0.06] ${focusRing}`}
    >
      {content}
    </a>
  ) : (
    <article className={`${darkCard} p-5`}>{content}</article>
  );
}

function NewsFeed({ news = [] }) {
  const visibleNews = news.slice(0, 5);

  return (
    <aside className={`${darkCard} p-5 sm:p-7`}>
      <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#66f5d1]">News feed</p>
          <h3 className="mt-2 text-2xl font-black">最新动态</h3>
        </div>
        <span className="relative mt-1 flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#66f5d1] opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00d6b4]" />
        </span>
      </div>

      {visibleNews.length > 0 ? (
        <ol className="mt-2">
          {visibleNews.map((item, index) => {
            const isLatest = index === 0;
            const content = (
              <div className={`group relative grid grid-cols-[2.25rem_1fr] gap-3 rounded-2xl px-3 py-4 transition ${isLatest ? 'bg-[#66f5d1]/[0.07]' : 'hover:bg-white/[0.04]'}`}>
                <div className="relative flex justify-center">
                  {index < visibleNews.length - 1 && <span aria-hidden="true" className="absolute left-1/2 top-7 h-[calc(100%+1rem)] w-px -translate-x-1/2 bg-white/10" />}
                  <span className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full font-mono text-[10px] font-black ${isLatest ? 'bg-[#66f5d1] text-[#073b32]' : 'border border-white/15 bg-[#0d2437] text-slate-400'}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="min-w-0 pr-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <time>{item.date || '最近更新'}</time>
                    {item.category && (
                      <>
                        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-slate-600" />
                        <span className="font-semibold text-[#66f5d1]">{item.category}</span>
                      </>
                    )}
                    {isLatest && <span className="rounded bg-[#ffdc55] px-1.5 py-0.5 text-[10px] font-black text-[#3d2f00]">NEW</span>}
                  </div>
                  <div className="mt-2 flex items-start gap-3">
                    <p className="flex-1 text-sm font-semibold leading-6 text-slate-200">{item.title || item.content}</p>
                    {item.href && <ArrowIcon className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition group-hover:translate-x-1 group-hover:text-[#ffdc55]" />}
                  </div>
                  {item.title && item.content && <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-400">{item.content}</p>}
                </div>
              </div>
            );

            return item.href ? (
              <li key={item.id}>
                <a href={item.href} {...linkProps(item.href)} className={`block rounded-2xl ${focusRing}`}>{content}</a>
              </li>
            ) : (
              <li key={item.id}>{content}</li>
            );
          })}
        </ol>
      ) : (
        <div className="flex min-h-64 flex-col items-center justify-center px-6 text-center">
          <p className="font-bold text-slate-300">暂时没有新动态</p>
          <p className="mt-1 text-sm text-slate-500">新的活动消息会第一时间出现在这里。</p>
        </div>
      )}

      {news.length > visibleNews.length && (
        <p className="mt-4 border-t border-white/10 pt-5 text-center text-sm font-semibold text-slate-500">
          还有 {news.length - visibleNews.length} 条历史动态
        </p>
      )}
    </aside>
  );
}

function RecentMatches({ matches = [], news = [] }) {
  // Open activities first (soonest first), then everything else newest first.
  const ordered = [
    ...matches.filter(isUpcoming).sort((a, b) => getActivityDate(a).localeCompare(getActivityDate(b))),
    ...matches.filter((activity) => !isUpcoming(activity)).sort((a, b) => getActivityDate(b).localeCompare(getActivityDate(a))),
  ];
  const featured = ordered[0];
  const secondary = ordered.slice(1, 3);

  return (
    <SectionShell id="recent-matches">
      <div aria-hidden="true" className="absolute -left-40 top-24 -z-10 h-80 w-80 rounded-full bg-[#1376ff]/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-32 bottom-10 -z-10 h-80 w-80 rounded-full bg-[#00d6b4]/15 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="What's on"
          title="近期活动"
          description="每周的游戏联动和不定期的正式赛事都在这里，挑一个感兴趣的上车吧。"
        />

        <div className="mt-10 grid items-start gap-7 lg:grid-cols-[minmax(0,7fr)_minmax(22rem,5fr)]">
          <div className="min-w-0">
            <FeaturedActivity activity={featured} />
            {secondary.length > 0 && (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {secondary.map((activity) => <CompactActivity key={activity.id} activity={activity} />)}
              </div>
            )}
          </div>
          <NewsFeed news={news} />
        </div>
      </div>
    </SectionShell>
  );
}

export default RecentMatches;
