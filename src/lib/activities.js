// Shared helpers for homepage activities (tournaments and game collabs alike).

export const KIND_LABELS = {
  tournament: '赛事',
  collab: '联动',
};

const STATUS_LABELS = {
  征集中: '报名中',
  筹备中: '筹备中',
  已完赛: '已结束',
};

export const getStatusLabel = (status) => STATUS_LABELS[status] || status || '筹备中';

export const isUpcoming = (activity) => Boolean(activity) && activity.status !== '已完赛';

export function getActivityKind(activity) {
  if (activity?.kind === 'tournament' || activity?.kind === 'collab') return activity.kind;
  // Older records carry no kind: named cups ("…杯") are tournaments.
  return /杯/.test(activity?.title || '') ? 'tournament' : 'collab';
}

export function splitTitle(title = '') {
  const gameMatch = title.match(/^【([^】]+)】\s*/);
  return {
    game: gameMatch?.[1] || '',
    name: title.replace(/^【[^】]+】\s*/, '') || title,
  };
}

/** Returns a YYYY-MM-DD string for sorting, or '' when the date is unknown. */
export function getActivityDate(activity) {
  if (activity?.eventDate) return String(activity.eventDate).slice(0, 10);
  const value = activity?.date || '';
  const parts = value.match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/);
  if (!parts) return '';
  return `${parts[1]}-${parts[2].padStart(2, '0')}-${parts[3].padStart(2, '0')}`;
}

/** Human-friendly date: ISO dates become 2026年1月30日, free-text labels stay as written. */
export function formatActivityDate(activity) {
  const value = activity?.date || '';
  const parts = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (parts) return `${parts[1]}年${Number(parts[2])}月${Number(parts[3])}日`;
  return value || '时间待定';
}

export const isExternalHref = (href = '') => /^https?:\/\//i.test(href);

/** Card artwork set on the activity itself: an http(s) URL or a site path like /activities/x.webp. */
export function getActivityImage(activity) {
  const url = activity?.imageUrl || '';
  return /^https?:\/\//i.test(url) || /^\/(?!\/)/.test(url) ? url : '';
}

/**
 * primary: the main call to action. secondary: an extra link (e.g. a Steam page).
 * Open activities without their own registration page send people to the
 * community join block, because that is where sign-ups happen.
 */
export function getActivityActions(activity) {
  if (!activity) {
    return { primary: { label: '查看近期活动', href: '#recent-matches' }, secondary: null };
  }

  const href = activity.actionHref || activity.resultLink || '';
  const link = href ? { label: activity.actionLabel || '', href } : null;

  if (activity.status === '征集中') {
    if (activity.signupHref) {
      return {
        primary: { label: '进群报名', href: activity.signupHref },
        secondary: link ? { label: link.label || '活动详情', href } : null,
      };
    }
    if (link && href.startsWith('/')) {
      return { primary: { label: link.label || '立即报名', href }, secondary: null };
    }
    return {
      primary: { label: '进群报名', href: '#join' },
      secondary: link ? { label: link.label || '活动详情', href } : null,
    };
  }

  if (activity.status === '已完赛' || !activity.status) {
    return {
      primary: link ? { label: link.label || '查看回顾', href } : null,
      secondary: null,
    };
  }

  return {
    primary: link ? { label: link.label || '活动详情', href } : null,
    secondary: null,
  };
}

/** Latest three activities: open/upcoming ones first (soonest first), then the most recent finished ones. */
export function buildFeaturedActivities(recent = [], past = [], count = 3) {
  const byDateAsc = (a, b) => getActivityDate(a).localeCompare(getActivityDate(b));
  const upcoming = recent.filter(isUpcoming).sort(byDateAsc);
  const finished = past
    .map((activity) => ({ ...activity, status: activity.status || '已完赛' }))
    .sort((a, b) => byDateAsc(b, a));
  return [...upcoming, ...finished].slice(0, count);
}
