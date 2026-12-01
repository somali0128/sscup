import { useMemo, useState } from 'react';
import { formatActivityDate, getActivityDate, splitTitle } from '../lib/activities';
import { darkCard, focusRing, linkProps } from '../lib/site';
import { ArrowIcon, KindTag, SectionHeader, SectionShell } from './ui';

const INITIAL_VISIBLE_COUNT = 3;

function ArchiveIcon() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M5 8h14M7 8V5h10v3m-9 0v11h8V8m-5 4h2" />
    </svg>
  );
}

function MatchArchiveCard({ match }) {
  const { game, name } = splitTitle(match.title);

  return (
    <article className={`${darkCard} group flex min-h-[15rem] flex-col p-5 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] sm:p-6`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <KindTag activity={match} />
          {game && <span className="text-xs font-bold text-slate-400">{game}</span>}
        </div>
        <time dateTime={getActivityDate(match) || undefined} className="font-mono text-xs text-slate-500">
          {match.date ? formatActivityDate(match) : '日期待整理'}
        </time>
      </div>

      <h3 className="mt-6 text-xl font-black leading-snug text-white">{name}</h3>
      <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-400">{match.description}</p>

      <div className="mt-auto border-t border-white/10 pt-4">
        {match.resultLink ? (
          <a
            href={match.resultLink}
            {...linkProps(match.resultLink)}
            className={`group/link inline-flex min-h-10 items-center gap-2 rounded-lg text-sm font-bold text-[#66f5d1] transition hover:text-[#ffdc55] ${focusRing}`}
          >
            查看回顾
            <ArrowIcon className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
          </a>
        ) : (
          <span className="inline-flex min-h-10 items-center text-sm font-semibold text-slate-600">暂无公开回顾</span>
        )}
      </div>
    </article>
  );
}

function QuarterGroup({ quarter, matches }) {
  return (
    <div>
      <div className="mb-5 flex items-center gap-4">
        <h3 className="shrink-0 font-mono text-sm font-black tracking-wider text-[#ffdc55]">{quarter}</h3>
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        <span className="shrink-0 text-xs font-semibold text-slate-500">{matches.length} 场</span>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {matches.map((match) => <MatchArchiveCard key={match.id} match={match} />)}
      </div>
    </div>
  );
}

function PastMatches({ pastMatches = [] }) {
  const [showAll, setShowAll] = useState(false);
  const sortedMatches = useMemo(
    () => [...pastMatches].sort((a, b) => getActivityDate(b).localeCompare(getActivityDate(a))),
    [pastMatches],
  );
  const groupedMatches = useMemo(
    () => Object.entries(sortedMatches.reduce((groups, match) => {
      const quarter = match.quarter || '其他活动';
      if (!groups[quarter]) groups[quarter] = [];
      groups[quarter].push(match);
      return groups;
    }, {})).sort(([a], [b]) => b.localeCompare(a)),
    [sortedMatches],
  );
  const recentMatches = sortedMatches.slice(0, INITIAL_VISIBLE_COUNT);
  const hasMore = sortedMatches.length > INITIAL_VISIBLE_COUNT;

  return (
    <SectionShell id="past-matches">
      <div aria-hidden="true" className="absolute -left-32 bottom-10 -z-10 h-72 w-72 rounded-full bg-[#00d6b4]/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Archive"
          title="往期活动"
          description="一起玩过的游戏、打过的比赛，都记在这里。"
          aside={(
            <div className="inline-flex items-center gap-3 self-start rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-bold text-slate-300 sm:self-auto">
              <span className="text-[#66f5d1]"><ArchiveIcon /></span>
              共 {sortedMatches.length} 场活动
            </div>
          )}
        />

        {sortedMatches.length > 0 ? (
          <div id="match-archive-list" className="mt-10">
            {showAll ? (
              <div className="space-y-10">
                {groupedMatches.map(([quarter, matches]) => (
                  <QuarterGroup key={quarter} quarter={quarter} matches={matches} />
                ))}
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {recentMatches.map((match) => <MatchArchiveCard key={match.id} match={match} />)}
              </div>
            )}
          </div>
        ) : (
          <div className={`${darkCard} mt-10 flex min-h-64 flex-col items-center justify-center border-dashed px-6 text-center`}>
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/5 text-slate-500"><ArchiveIcon /></div>
            <h3 className="mt-5 text-lg font-black text-slate-200">活动记录正在整理</h3>
            <p className="mt-2 text-sm text-slate-500">结束的活动会被收录在这里。</p>
          </div>
        )}

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              aria-controls="match-archive-list"
              aria-expanded={showAll}
              onClick={() => setShowAll((current) => !current)}
              className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-7 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:border-[#ffdc55] hover:bg-[#ffdc55] hover:text-[#091722] ${focusRing}`}
            >
              {showAll ? '收起活动档案' : `查看全部 ${sortedMatches.length} 场活动`}
              <svg aria-hidden="true" className={`h-5 w-5 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </SectionShell>
  );
}

export default PastMatches;
