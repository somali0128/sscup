import { useEffect, useMemo, useState } from 'react';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import { darkCard, focusRing } from '../lib/site';
import { SectionHeader, SectionShell } from './ui';

const INITIAL_VISIBLE_COUNT = 10;

const scoreLabels = {
  participation: '参赛',
  ranking: '名次',
  honors: '荣誉',
  contribution: '贡献',
  bonus: '加成',
};

const podiumStyles = {
  1: {
    order: 'md:order-2',
    card: 'leaderboard-champion border-[#ffdc55]/60 bg-[linear-gradient(180deg,rgba(255,220,85,0.16),rgba(13,36,55,0.92)_45%)]',
    badge: 'bg-[#ffdc55] text-[#3d2f00]',
    ring: 'ring-[#ffdc55]/60',
    label: '榜首',
    icon: '🥇',
  },
  2: {
    order: 'md:order-1 md:mt-12',
    card: 'border-slate-300/35 bg-[linear-gradient(180deg,rgba(203,213,225,0.12),rgba(13,36,55,0.9)_45%)]',
    badge: 'bg-slate-300 text-slate-800',
    ring: 'ring-slate-300/45',
    label: '第二名',
    icon: '🥈',
  },
  3: {
    order: 'md:order-3 md:mt-12',
    card: 'border-[#d78b52]/45 bg-[linear-gradient(180deg,rgba(215,139,82,0.14),rgba(13,36,55,0.9)_45%)]',
    badge: 'bg-[#d78b52] text-white',
    ring: 'ring-[#d78b52]/45',
    label: '第三名',
    icon: '🥉',
  },
};

const rarityColors = {
  orange: 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-orange-500/30',
  purple: 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-purple-500/30',
  blue: 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-blue-500/30',
  green: 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-green-500/30',
};

function PlayerAvatar({ player, className = 'h-16 w-16', ringClass = 'ring-white/10', ringWidth = 'ring-4' }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`${className} flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#173a55] ${ringWidth} ${ringClass}`}>
      {player.avatar && !hasError ? (
        <img
          src={player.avatar}
          alt={player.name}
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
          crossOrigin="anonymous"
          onError={() => setHasError(true)}
        />
      ) : (
        <span className="font-bold text-slate-300">{player.name.charAt(0)}</span>
      )}
    </div>
  );
}

function HonorTag({ tag, size = 'md' }) {
  const name = typeof tag === 'string' ? tag : tag.name;
  const description = typeof tag === 'string' ? '' : tag.description;
  const rarity = typeof tag === 'object' ? tag.rarity : null;
  const sizing = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';
  const tagContent = (
    <span className={`inline-flex whitespace-nowrap rounded-full font-semibold shadow-md ${sizing} ${rarityColors[rarity] || 'bg-[#1E90FF] text-white'}`}>
      {name}
    </span>
  );

  return description ? (
    <Tippy content={description} placement="top" arrow theme="dark">
      {tagContent}
    </Tippy>
  ) : tagContent;
}

function HonorTags({ tags = [], align = 'center', size = 'md', limit = Infinity }) {
  const visible = tags.slice(0, limit);
  const hidden = tags.slice(limit);
  const hiddenNames = hidden.map((tag) => (typeof tag === 'string' ? tag : tag.name)).join('、');

  return (
    <div className={`flex flex-wrap gap-1.5 ${align === 'start' ? 'justify-start' : 'justify-center'}`}>
      {visible.map((tag, index) => (
        <HonorTag key={`${typeof tag === 'string' ? tag : tag.name}-${index}`} tag={tag} size={size} />
      ))}
      {hidden.length > 0 && (
        <Tippy content={hiddenNames} placement="top" arrow theme="dark">
          <span tabIndex={0} className="inline-flex rounded-full border border-white/15 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
            +{hidden.length}
          </span>
        </Tippy>
      )}
    </div>
  );
}

function ScoreDisplay({ player, displayedScore, maxScore, prominent = false }) {
  const breakdown = player.scoreBreakdown && typeof player.scoreBreakdown === 'object'
    ? Object.entries(player.scoreBreakdown).filter(([, value]) => Number.isFinite(value) && value > 0)
    : [];
  const percentage = maxScore > 0 ? Math.max(4, (player.score / maxScore) * 100) : 0;

  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <span className="text-sm font-medium text-slate-400">活跃分</span>
        <strong className={`${prominent ? 'text-4xl text-[#ffdc55]' : 'text-2xl text-white'} font-black tracking-tight`}>
          {displayedScore.toLocaleString()}
        </strong>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
        <div
          className={`h-full rounded-full ${prominent ? 'bg-gradient-to-r from-[#e8b923] to-[#ffdc55]' : 'bg-gradient-to-r from-[#1376ff] to-[#66f5d1]'}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {breakdown.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
          {breakdown.map(([key, value]) => (
            <span key={key}>{scoreLabels[key] || key} <b className="text-slate-200">+{value.toLocaleString()}</b></span>
          ))}
        </div>
      )}
    </div>
  );
}

function BilibiliLink({ player, compact = false }) {
  if (!player.bilibiliLink) return null;

  return (
    <a
      href={`https://space.bilibili.com/${player.bilibiliLink}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`访问 ${player.name} 的 B 站主页`}
      className={`${compact ? 'h-8 w-8 px-0' : 'px-4 py-2'} inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FB7299] text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#E85A7F] ${focusRing}`}
    >
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
      </svg>
      {!compact && '访问B站'}
    </a>
  );
}

function PodiumCard({ player, rank, displayedScore, maxScore }) {
  const style = podiumStyles[rank];
  const isChampion = rank === 1;

  return (
    <article
      data-rank={rank}
      className={`${style.order} ${style.card} relative flex min-h-[30rem] flex-col overflow-hidden rounded-[1.75rem] border p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-sm`}
    >
      {isChampion && <div aria-hidden="true" className="absolute inset-x-10 -top-16 h-36 rounded-full bg-[#ffdc55]/20 blur-3xl" />}
      <div className="relative flex items-center justify-between">
        <span className={`rounded-full px-3 py-1 text-xs font-black tracking-wide ${style.badge}`}>{style.label}</span>
        <span className={`text-4xl ${isChampion ? 'champion-medal' : ''}`} aria-label={style.label}>{style.icon}</span>
      </div>

      <div className="relative mt-6 flex flex-col items-center text-center">
        <PlayerAvatar
          player={player}
          className={isChampion ? 'h-28 w-28 text-4xl' : 'h-24 w-24 text-3xl'}
          ringClass={style.ring}
        />
        <h3 className={`${isChampion ? 'text-2xl' : 'text-xl'} mt-5 font-black text-white`}>{player.name}</h3>
        <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">No.{rank}</p>
      </div>

      <div className="relative mt-6 border-y border-white/10 py-5">
        <ScoreDisplay player={player} displayedScore={displayedScore} maxScore={maxScore} prominent={isChampion} />
      </div>

      <div className="relative mt-5 flex flex-1 flex-col items-center justify-between gap-5">
        <HonorTags tags={player.honorTags} />
        <BilibiliLink player={player} />
      </div>
    </article>
  );
}

function RankingRow({ player, rank, displayedScore, maxScore }) {
  const tags = player.honorTags || [];
  const percentage = maxScore > 0 ? Math.max(3, (player.score / maxScore) * 100) : 0;

  return (
    <li className="group grid break-inside-avoid grid-cols-[2.25rem_2.25rem_minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-white/[0.05]">
      <span className="text-center font-mono text-sm font-black text-slate-500 group-hover:text-[#66f5d1]">
        {String(rank).padStart(2, '0')}
      </span>
      <PlayerAvatar player={player} className="h-9 w-9 text-sm" ringWidth="ring-2" />
      <div className="min-w-0">
        <div className="flex min-w-0 items-center gap-2">
          <h3 className="truncate text-sm font-bold text-white">{player.name}</h3>
          {tags.length > 0 && (
            <div className="hidden min-w-0 sm:block">
              <HonorTags tags={tags} align="start" size="sm" limit={2} />
            </div>
          )}
        </div>
        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.08]" aria-hidden="true">
          <div className="h-full rounded-full bg-gradient-to-r from-[#1376ff] to-[#66f5d1]" style={{ width: `${percentage}%` }} />
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        <span className="w-14 text-right font-mono text-sm font-black text-slate-200">
          {displayedScore.toLocaleString()}
        </span>
        {player.bilibiliLink ? <BilibiliLink player={player} compact /> : <span aria-hidden="true" className="w-8" />}
      </div>
    </li>
  );
}

function Leaderboard({ players }) {
  const [displayedScores, setDisplayedScores] = useState({});
  const [showAll, setShowAll] = useState(false);
  const [showScoreRules, setShowScoreRules] = useState(false);

  const sortedPlayers = useMemo(
    () => [...players].sort((a, b) => b.score - a.score),
    [players],
  );
  const podiumPlayers = sortedPlayers.slice(0, 3);
  const remainingPlayers = showAll
    ? sortedPlayers.slice(3)
    : sortedPlayers.slice(3, INITIAL_VISIBLE_COUNT);
  const maxScore = sortedPlayers[0]?.score || 0;

  useEffect(() => {
    const duration = 1600;
    const steps = 48;
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      setDisplayedScores(Object.fromEntries(
        sortedPlayers.map((player) => [
          player.id,
          step >= steps ? player.score : Math.floor((player.score / steps) * step),
        ]),
      ));
      if (step >= steps) window.clearInterval(timer);
    }, duration / steps);

    return () => window.clearInterval(timer);
  }, [sortedPlayers]);

  return (
    <SectionShell id="leaderboard" tone="deep">
      <div aria-hidden="true" className="absolute left-1/2 top-40 -z-10 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-[#ffdc55]/[0.06] blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Standings"
          title="排行榜"
          description="每参加一次活动、每拿到一枚荣誉，都会累积成你的活跃分。"
          aside={(
          <button
            type="button"
            aria-controls="score-rules"
            aria-expanded={showScoreRules}
            onClick={() => setShowScoreRules((current) => !current)}
            className={`inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-bold text-slate-200 transition hover:border-[#66f5d1]/40 hover:text-white sm:self-auto ${focusRing}`}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#66f5d1]/15 text-[#66f5d1]">?</span>
            积分如何计算
          </button>
          )}
        />

        {showScoreRules && (
          <div id="score-rules" className={`${darkCard} mt-6 grid gap-5 p-5 text-sm text-slate-400 md:grid-cols-[0.75fr_auto_1.5fr_auto_0.75fr] md:items-center`}>
            <div>
              <b className="block text-white">参与活动</b>
              <strong className="mt-1 block text-xl text-[#ffdc55]">+1,000 分</strong>
              <span className="mt-1 block text-xs">每参与一场活动</span>
            </div>
            <span className="hidden text-xl font-black text-[#66f5d1] md:block">+</span>
            <div>
              <b className="block text-white">荣誉成就</b>
              <div className="mt-2 flex flex-wrap gap-2 text-xs font-bold">
                <span className="rounded-full bg-amber-400 px-2.5 py-1 text-amber-950">金 +500</span>
                <span className="rounded-full bg-purple-500 px-2.5 py-1 text-white">紫 +300</span>
                <span className="rounded-full bg-blue-500 px-2.5 py-1 text-white">蓝 +200</span>
                <span className="rounded-full bg-green-500 px-2.5 py-1 text-white">绿 +100</span>
              </div>
              <span className="mt-2 block text-xs">每枚荣誉标签按稀有度加分</span>
            </div>
            <span className="hidden text-xl font-black text-[#66f5d1] md:block">=</span>
            <div>
              <b className="block text-white">活跃分</b>
              <strong className="mt-1 block text-xl text-[#ffdc55]">累计总分</strong>
              <span className="mt-1 block text-xs">用于排行榜排序</span>
            </div>
          </div>
        )}

        <div className="mt-12 grid items-start gap-6 md:grid-cols-3" aria-label="排行榜前三名">
          {podiumPlayers.map((player, index) => (
            <PodiumCard
              key={player.id}
              player={player}
              rank={index + 1}
              displayedScore={displayedScores[player.id] || 0}
              maxScore={maxScore}
            />
          ))}
        </div>

        {remainingPlayers.length > 0 && (
          <div className={`${darkCard} mt-14 p-3 sm:p-4`}>
            <div className="flex items-center justify-between px-3 pb-3 pt-1">
              <h3 className="text-base font-black text-white">其他排名</h3>
              <span className="font-mono text-xs text-slate-500">第 4–{showAll ? sortedPlayers.length : Math.min(INITIAL_VISIBLE_COUNT, sortedPlayers.length)} 名</span>
            </div>
            <ol id="leaderboard-more-players" className="gap-x-6 border-t border-white/10 pt-2 lg:columns-2">
              {remainingPlayers.map((player) => {
                const rank = sortedPlayers.indexOf(player) + 1;
                return (
                  <RankingRow
                    key={player.id}
                    player={player}
                    rank={rank}
                    displayedScore={displayedScores[player.id] || 0}
                    maxScore={maxScore}
                  />
                );
              })}
            </ol>
          </div>
        )}

        {sortedPlayers.length > INITIAL_VISIBLE_COUNT && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              aria-controls="leaderboard-more-players"
              aria-expanded={showAll}
              onClick={() => setShowAll((current) => !current)}
              className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-7 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:border-[#ffdc55] hover:bg-[#ffdc55] hover:text-[#091722] ${focusRing}`}
            >
              {showAll ? '收起排行榜' : `展开全部 ${sortedPlayers.length} 名`}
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

export default Leaderboard;
