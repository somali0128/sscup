import { useState } from 'react';
import { OOPZ_URL, QQ_GROUP_NUMBER, copyText } from '../lib/site';

const CONTACT_EMAIL = '2215440306@qq.com';

function Footer() {
  const [copyMessage, setCopyMessage] = useState('');

  const handleCopyQQGroup = async () => {
    try {
      await copyText(QQ_GROUP_NUMBER);
      setCopyMessage('已复制群号');
    } catch {
      setCopyMessage('复制失败，请手动复制群号');
    }
    window.setTimeout(() => setCopyMessage(''), 2000);
  };

  return (
    <footer className="border-t border-white/10 bg-[#05121f] py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center">
              <img src="/sscup.png" alt="S&S Cup Logo" className="mr-2 h-10 w-auto" />
              <span className="text-xl font-black">臭鱼烂虾杯</span>
            </div>
            <p className="text-sm text-slate-400">相信自己，创造奇迹</p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-[#66f5d1]">Play · Meet · Enjoy</p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-slate-300">社群</h3>
            <div className="space-y-2 text-sm">
              <a
                href={OOPZ_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-slate-400 transition-colors hover:text-[#66f5d1]"
              >
                Oopz
              </a>
              <button
                type="button"
                onClick={handleCopyQQGroup}
                className="flex items-center text-slate-400 transition-colors hover:text-[#ffdc55]"
              >
                QQ群：{QQ_GROUP_NUMBER}（点击复制）
              </button>
              <p aria-live="polite" className="min-h-5 text-xs text-[#ffdc55]">{copyMessage}</p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-slate-300">联系方式</h3>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center text-sm text-slate-400 transition-colors hover:text-[#66f5d1]"
            >
              <svg aria-hidden="true" className="mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} S&amp;S Cup. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
