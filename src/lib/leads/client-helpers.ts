export type CohortBlock = {
  id: string;
  days: Array<'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'>;
  startMinutes: number;
  endMinutes: number;
};

const WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;
const DAY_LABELS: Record<'en' | 'fr' | 'ar', readonly string[]> = {
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  fr: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
  ar: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
};

export const ieltsBands = Array.from({ length: 19 }, (_, index) => (index / 2).toFixed(1));

export function oranToday() {
  return new Date(Date.now() + 3_600_000).toISOString().slice(0, 10);
}

export function normalizeLeadPhone(value: string): string | null {
  let phone = value
    .normalize('NFKC')
    .trim()
    .replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 15))
    .replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
    .replace(/[\s().-]/g, '');
  if (phone.startsWith('00')) phone = `+${phone.slice(2)}`;
  if (/^2130?[567]\d{8}$/.test(phone)) phone = `+${phone}`;
  if (/^0[567]\d{8}$/.test(phone)) phone = `+213${phone.slice(1)}`;
  phone = phone.replace(/^\+2130(?=[567]\d{8}$)/, '+213');
  if (phone.startsWith('+213')) return /^\+213[567]\d{8}$/.test(phone) ? phone : null;
  return /^\+[1-9]\d{6,14}$/.test(phone) ? phone : null;
}

function formatCohortClock(minutes: number) {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

export function formatCohortBlock(
  block: { days: string[]; startMinutes: number; endMinutes: number },
  locale: 'en' | 'fr' | 'ar',
) {
  const days = WEEKDAYS.flatMap((day, index) => (block.days.includes(day) ? [DAY_LABELS[locale][index]] : []));
  return {
    days: new Intl.ListFormat(locale).format(days),
    time: `${formatCohortClock(block.startMinutes)}–${formatCohortClock(block.endMinutes)}`,
  };
}
