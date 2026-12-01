import { useState } from 'react';
import { OOPZ_URL, QQ_GROUP_NUMBER, copyText, darkCard, focusRing } from '../lib/site';
import { ExternalIcon, SectionHeader, SectionShell } from './ui';

const pillars = [
  {
    index: '01',
    title: '每周游戏联动',
    body: '每周挑一款好玩的游戏一起开黑，不比输赢，只图开心。想玩什么也可以在群里提。',
  },
  {
    index: '02',
    title: '不定期正式赛事',
    body: '无畏契约、街霸 6、雀魂……想认真比一场的时候，就办一届臭鱼烂虾杯。',
  },
  {
    index: '03',
    title: '一点小礼物',
    body: '正式赛事里，主办方会自掏腰包给参与者准备一点小礼品！赞助商位招租…',
  },
];

function JoinBlock() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const handleCopy = async () => {
    try {
      await copyText(QQ_GROUP_NUMBER);
      setCopyFailed(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyFailed(true);
    }
  };

  return (
    <div id="join" className="relative mt-6 scroll-mt-24 overflow-hidden rounded-[1.75rem] border border-[#ffdc55]/30 bg-[linear-gradient(120deg,rgba(255,220,85,0.12),rgba(13,36,55,0.9)_55%,rgba(0,214,180,0.12))] p-6 sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ffdc55]">How to join</p>
          <h3 className="mt-2 text-2xl font-black sm:text-3xl">进群就能上车</h3>
          <p className="mt-2 max-w-xl text-slate-300">
            所有活动的报名、组队和时间通知都在群里。新朋友直接进群打个招呼就好。
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#ffdc55] px-6 py-3 font-bold text-[#091722] shadow-[0_12px_40px_rgba(255,220,85,0.18)] transition hover:-translate-y-0.5 hover:bg-[#ffe57e] ${focusRing}`}
          >
            {copied ? '已复制群号' : `复制 QQ 群号 ${QQ_GROUP_NUMBER}`}
          </button>
          <a
            href={OOPZ_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 ${focusRing}`}
          >
            加入 Oopz
            <ExternalIcon />
          </a>
        </div>
      </div>
      <p aria-live="polite" className={copyFailed ? 'mt-3 text-sm text-[#ffdc55]' : 'sr-only'}>
        {copyFailed ? `复制失败，请手动复制群号：${QQ_GROUP_NUMBER}` : copied ? '已复制群号' : ''}
      </p>
    </div>
  );
}

function About() {
  return (
    <SectionShell id="about" tone="deep">
      <div aria-hidden="true" className="absolute -right-40 top-10 -z-10 h-96 w-96 rounded-full bg-[#1376ff]/20 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="About us"
          title="关于臭鱼烂虾杯"
          description="一个玩游戏、交朋友的玩家社群。相信自己，创造奇迹——享受快乐才是最重要的！"
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article key={pillar.index} className={`${darkCard} p-6`}>
              <span className="font-mono text-sm font-black text-[#66f5d1]">{pillar.index}</span>
              <h3 className="mt-4 text-xl font-black">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{pillar.body}</p>
            </article>
          ))}
        </div>

        <JoinBlock />
      </div>
    </SectionShell>
  );
}

export default About;
