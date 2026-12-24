import type { DeadlineType, Lang } from './types';

export interface StarterItem {
  key: string;
  type: DeadlineType;
  /** Example offset from today, so the demo is never stale. User edits to their real date. */
  inDays: number;
  name: Record<Lang, string>;
}

export const STARTER_PACK: StarterItem[] = [
  {
    key: 'refund-preference',
    type: 'aid',
    inDays: 5,
    name: {
      en: 'Choose how my refund money reaches me',
      fa: 'انتخاب کنم پول برگشتی چطور به من برسد',
    },
  },
  {
    key: 'registration-closes',
    type: 'registration',
    inDays: 14,
    name: {
      en: 'Registration closes — check I am full-time (12+ units)',
      fa: 'ثبت‌نام بسته می‌شود — چک کنم تمام‌وقت هستم (۱۲+ واحد)',
    },
  },
  {
    key: 'scholarship',
    type: 'scholarship',
    inDays: 30,
    name: {
      en: 'Scholarship application closes',
      fa: 'درخواست بورسیه بسته می‌شود',
    },
  },
  {
    key: 'aid-requirements',
    type: 'aid',
    inDays: 10,
    name: {
      en: 'Answer financial-aid “unsatisfied requirements”',
      fa: 'به «شرایط برآورده‌نشده» کمک مالی پاسخ بدهم',
    },
  },
  {
    key: 'textbook-credit',
    type: 'aid',
    inDays: 21,
    name: {
      en: 'Use textbook / transport credit before it expires',
      fa: 'اعتبار کتاب / ترانسپورت را قبل از ختم شدن استفاده کنم',
    },
  },
  {
    key: 'waitlist-check',
    type: 'registration',
    inDays: 3,
    name: {
      en: 'Check my waitlist position (24 hours to claim a seat)',
      fa: 'جایگاه فهرست انتظار را چک کنم (۲۴ ساعت برای گرفتن چوکی)',
    },
  },
];

/** YYYY-MM-DD for today + offset days (local calendar). */
export function dateInDays(offset: number, today: Date = new Date()): string {
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
