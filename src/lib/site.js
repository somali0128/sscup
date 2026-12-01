// Shared styling tokens and site-wide helpers.

export const darkCard = 'rounded-[1.5rem] border border-white/10 bg-white/[0.035] backdrop-blur-sm';

export const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdc55]';

export function linkProps(href) {
  return /^https?:\/\//i.test(href || '') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

export async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  document.execCommand('copy');
  document.body.removeChild(textArea);
}

export const QQ_GROUP_NUMBER = '994272699';
export const OOPZ_URL = 'https://oopz.cn/i/ja2cSH';
