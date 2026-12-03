import { useState } from 'react';
import {
  buildFeaturedActivities,
  formatActivityDate,
  getActivityActions,
  getActivityImage,
} from '../lib/activities';
import { linkProps } from '../lib/site';
import { ExternalIcon, KindTag, StatusPill } from './ui';

const communityGames = ['无畏契约', '街霸 6', '雀魂', '骗子酒馆', 'Rat Game', '每周游戏联动'];

const getMatchArtwork = (title = '') => {
  if (title.includes('街霸')) return '/sf6.png';
  if (title.includes('雀魂') || title.includes('麻将')) return '/header_schinese.jpg';
  return null;
};

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function ChevronIcon({ direction = 'next' }) {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.25"
        d={direction === 'previous' ? 'm15 18-6-6 6-6' : 'm9 6 6 6-6 6'}
      />
    </svg>
  );
}

function MatchCard({
  match,
  isLoading,
  matchIndex,
  matchCount,
  onChangeMatch,
  isActive,
  position,
  isOutgoing,
  onShuffleEnd,
}) {
  const { primary, secondary } = getActivityActions(match);
  const cardLink = primary?.href ? primary : secondary;
  const customArtwork = getActivityImage(match);
  const artwork = customArtwork || getMatchArtwork(match?.title);
  const hasMultipleMatches = matchCount > 1;

  return (
    <article
      aria-hidden={!isActive}
      data-stack-position={position}
      onAnimationEnd={(event) => {
        if (
          isOutgoing &&
          event.target === event.currentTarget &&
          event.animationName === 'hero-card-to-back'
        ) {
          onShuffleEnd();
        }
      }}
      className={`hero-stack-card overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#0d2437]/90 shadow-[0_35px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl ${isOutgoing ? 'hero-stack-card-outgoing' : ''}`}
    >
      <div className="relative h-52 overflow-hidden sm:h-64">
        {artwork ? (
          <img
            src={artwork}
            alt=""
            className={`h-full w-full object-cover ${customArtwork ? '' : 'opacity-85'}`}
          />
        ) : (
          <div className="h-full w-full bg-[linear-gradient(135deg,#1376ff_0%,#0a3654_50%,#00b99a_100%)]" />
        )}
        <div className={`absolute inset-0 bg-gradient-to-t from-[#0d2437] to-transparent ${customArtwork ? 'via-transparent' : 'via-[#0d2437]/20'}`} />
        {!customArtwork && <div aria-hidden="true" className="absolute -right-10 -top-8 text-[9rem] font-black leading-none text-white/[0.08] sm:text-[12rem]">S&amp;S</div>}
        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-[#071827]/75 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] backdrop-blur-md">
          {isLoading ? '同步活动情报' : match?.status === '征集中' ? 'Up next' : 'Latest event'}
        </div>

        {hasMultipleMatches && isActive && (
          <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full border border-white/15 bg-[#071827]/70 p-1 text-white shadow-lg backdrop-blur-md">
            <span className="min-w-12 text-center font-mono text-[11px] tracking-wider text-slate-200">
              {String(matchIndex + 1).padStart(2, '0')} / {String(matchCount).padStart(2, '0')}
            </span>
            <button
              type="button"
              aria-label="下一个活动"
              onClick={onChangeMatch}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#ffdc55]"
            >
              <ChevronIcon />
            </button>
          </div>
        )}

        {!customArtwork && (
          <img
            src="/sscup.png"
            alt="S&S Cup Logo"
            className="absolute bottom-3 right-4 h-20 w-20 object-contain drop-shadow-2xl sm:h-24 sm:w-24"
          />
        )}
      </div>

      <div className="relative p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {isLoading || !match ? (
              <span className="rounded-full border border-[#66f5d1]/40 bg-[#66f5d1]/15 px-3 py-1 text-xs font-bold tracking-wide text-[#8fffe4]">
                {isLoading ? '数据同步中' : '新活动筹备中'}
              </span>
            ) : (
              <>
                <StatusPill status={match.status} />
                <KindTag activity={match} />
              </>
            )}
          </div>
          <span className="text-sm text-slate-400">{match ? formatActivityDate(match) : '时间待定'}</span>
        </div>
        <h2 className="mt-5 text-2xl font-black tracking-tight sm:text-3xl">
          {match?.title || '下一场活动正在筹备'}
        </h2>
        <p className="mt-3 min-h-12 text-sm leading-6 text-slate-300 sm:text-base">
          {match?.description || '关注活动动态，挑一个你喜欢的游戏，和新老朋友一起上车。'}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
          {secondary ? (
            <a
              href={secondary.href}
              {...linkProps(secondary.href)}
              tabIndex={isActive ? 0 : -1}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#66f5d1] transition hover:text-[#ffdc55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffdc55]"
            >
              {secondary.label}
              <ExternalIcon />
            </a>
          ) : (
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#66f5d1]">Play · Meet · Enjoy</span>
          )}
          {cardLink && (
            <a
              href={cardLink.href}
              {...linkProps(cardLink.href)}
              tabIndex={isActive ? 0 : -1}
              aria-label={`${cardLink.label}：${match?.title || '近期活动'}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 transition hover:border-[#ffdc55] hover:bg-[#ffdc55] hover:text-[#091722] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffdc55]"
            >
              <ArrowIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Hero({ recentMatches = [], pastMatches = [], isLoading = false }) {
  const orderedMatches = buildFeaturedActivities(recentMatches, pastMatches);
  const matchCount = orderedMatches.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);
  const safeActiveIndex = matchCount ? activeIndex % matchCount : 0;
  const featuredMatch = orderedMatches[safeActiveIndex];
  const action = getActivityActions(featuredMatch).primary
    || { label: '查看近期活动', href: '#recent-matches' };

  const shuffleToNextMatch = () => {
    if (matchCount < 2 || isShuffling) return;
    setIsShuffling(true);
  };

  const finishShuffle = () => {
    setActiveIndex((index) => (index + 1) % Math.max(matchCount, 1));
    setIsShuffling(false);
  };

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#071827] text-white"
    >
      <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-30" />
      <div aria-hidden="true" className="absolute -left-40 top-16 h-96 w-96 rounded-full bg-[#1376ff]/35 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-36 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[#00d6b4]/25 blur-3xl" />
      <div aria-hidden="true" className="absolute bottom-0 left-1/3 h-32 w-72 -rotate-12 bg-[#ff5a36]/15 blur-3xl" />

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#8fffe4] backdrop-blur-md sm:text-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ffdc55] opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#ffdc55]" />
            </span>
            相信自己，创造奇迹
          </div>

          <h1 className="text-[clamp(3rem,5.2vw,5rem)] font-black leading-[0.92] tracking-[-0.055em]">
            臭鱼烂虾，
            <span className="mt-3 block text-[#66f5d1] sm:mt-4">也能创造奇迹。</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            不论段位，不限游戏。每周都有新的游戏联动，不定期还有正式赛事——叫上朋友，来认识一群愿意认真玩、开心玩的人。
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={action.href}
              {...linkProps(action.href)}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#ffdc55] px-6 py-3 font-bold text-[#091722] shadow-[0_12px_40px_rgba(255,220,85,0.18)] transition hover:-translate-y-0.5 hover:bg-[#ffe57e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdc55]"
            >
              {action.label}
              <span className="transition-transform group-hover:translate-x-1"><ArrowIcon /></span>
            </a>
            <a
              href="#about"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/20 bg-white/[0.06] px-6 py-3 font-semibold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              认识我们
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
            <span className="flex items-center gap-2"><b className="text-[#66f5d1]">01</b> 新手老手都欢迎</span>
            <span className="flex items-center gap-2"><b className="text-[#66f5d1]">02</b> 每周游戏联动</span>
            <span className="flex items-center gap-2"><b className="text-[#66f5d1]">03</b> 快乐第一</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem] lg:mx-0 lg:justify-self-end">
          <div aria-hidden="true" className="absolute -inset-5 rotate-3 rounded-[2rem] border border-[#66f5d1]/20 bg-[#66f5d1]/5" />
          <div className="hero-float hero-stack-scene relative h-[32.5rem] w-[calc(100%-1.25rem)] sm:h-[35.5rem]">
            {(matchCount ? orderedMatches : [null]).map((match, index) => {
              const position = matchCount
                ? (index - safeActiveIndex + matchCount) % matchCount
                : 0;
              const displayPosition = isShuffling && position > 0 ? position - 1 : position;

              return (
                <MatchCard
                  key={match?.id || 'loading-match'}
                  match={match}
                  isLoading={isLoading}
                  isActive={position === 0}
                  isOutgoing={isShuffling && position === 0}
                  position={displayPosition}
                  matchIndex={index}
                  matchCount={matchCount}
                  onChangeMatch={shuffleToNextMatch}
                  onShuffleEnd={finishShuffle}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative border-y border-white/10 bg-[#05121f]/80 py-3 backdrop-blur-sm">
        <div className="overflow-hidden" aria-label={`活动游戏：${communityGames.join('、')}`}>
          <div aria-hidden="true" className="hero-marquee-track whitespace-nowrap text-xs font-bold uppercase tracking-[0.22em] text-slate-400">
            {[0, 1].map((group) => (
              <div key={group} className="hero-marquee-group">
                {communityGames.map((game) => (
                  <span key={`${group}-${game}`} className="flex items-center gap-[clamp(1.5rem,4vw,4rem)]">
                    {game}<i className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#ffdc55]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
