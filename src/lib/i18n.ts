import type { DeadlineType, Lang } from './types';

export interface TypeGuide {
  label: string;
  what: string;
  ifMissed: string;
  checklist: string[];
}

export interface Strings {
  appName: string;
  tagline: string;
  addTitle: string;
  nameLabel: string;
  namePlaceholder: string;
  dateLabel: string;
  typeLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  addButton: string;
  saveButton: string;
  cancelButton: string;
  editButton: string;
  deleteButton: string;
  markDone: string;
  markNotDone: string;
  doneBadge: string;
  emptyTitle: string;
  emptyBody: string;
  starterTitle: string;
  starterBody: string;
  addStarter: string;
  addedStarter: string;
  whatIsThis: string;
  ifYouMissIt: string;
  checklistTitle: string;
  errorName: string;
  errorDate: string;
  summaryOverdue: string;
  summaryWeek: string;
  summaryDone: string;
  filterAll: string;
  filterOpen: string;
  filterDone: string;
  daysLeft: (n: number) => string;
  guides: Record<DeadlineType, TypeGuide>;
}

const en: Strings = {
  appName: 'Deadline Buddy',
  tagline: 'College deadlines, explained in plain words — so a buried date never costs you money.',
  addTitle: 'Add a deadline',
  nameLabel: 'What is it?',
  namePlaceholder: 'e.g. Scholarship application closes',
  dateLabel: 'Last day',
  typeLabel: 'Kind',
  notesLabel: 'Your notes (optional)',
  notesPlaceholder: 'Link, office, or anything you want to remember',
  addButton: 'Add deadline',
  saveButton: 'Save changes',
  cancelButton: 'Cancel',
  editButton: 'Edit',
  deleteButton: 'Delete',
  markDone: 'Mark done',
  markNotDone: 'Not done yet',
  doneBadge: 'Done',
  emptyTitle: 'No deadlines yet',
  emptyBody: 'Add your first one above, or copy from the starter pack below and change the dates to yours.',
  starterTitle: 'Starter pack — common college deadlines',
  starterBody: 'Copy one, then edit the date to match your college. Dates here are examples, not your real dates.',
  addStarter: 'Add to my list',
  addedStarter: 'On your list ✓',
  whatIsThis: 'What this is',
  ifYouMissIt: 'If you miss it',
  checklistTitle: 'Before the day',
  errorName: 'Give it a short name first.',
  errorDate: 'Pick a real date.',
  summaryOverdue: 'overdue',
  summaryWeek: 'due this week',
  summaryDone: 'done',
  filterAll: 'All',
  filterOpen: 'Still to do',
  filterDone: 'Done',
  daysLeft: (n) => {
    if (n < 0) return n === -1 ? '1 day late' : `${-n} days late`;
    if (n === 0) return 'Due today';
    if (n === 1) return 'Tomorrow — 1 day left';
    return `${n} days left`;
  },
  guides: {
    aid: {
      label: 'Money / financial aid',
      what: 'Money from the government or your college that helps pay for classes, books, food, or transport. Some of it you must ask for again every year.',
      ifMissed: 'You can lose the money for the whole term — even if you qualified. Textbook and transport help often expires and cannot be claimed later.',
      checklist: [
        'Open your college portal and check your aid status',
        'Answer any “unsatisfied requirement” questions',
        'Choose how refunds reach you (your own bank account)',
        'Screenshot the confirmation page',
      ],
    },
    registration: {
      label: 'Registration / classes',
      what: 'The last day to sign up for classes, join a waitlist, or change your schedule for the term.',
      ifMissed: 'Classes fill up. You may drop below full-time, which can shrink your financial aid and delay graduation.',
      checklist: [
        'Check you have at least 12 units for full-time',
        'Look at your waitlist position',
        'If a seat opens, register within 24 hours',
        'Screenshot your final schedule and unit total',
      ],
    },
    scholarship: {
      label: 'Scholarship',
      what: 'Free money for school that you do not pay back. Usually one application covers many scholarships at once.',
      ifMissed: 'The application closes for the year. There is normally no late option, even one day late.',
      checklist: [
        'Write your personal statement early — do not wait for the last day',
        'Get your unofficial transcript ready',
        'Submit, then check for a confirmation email',
      ],
    },
    class: {
      label: 'Class work',
      what: 'Homework, a project, a quiz, or an exam for one of your classes.',
      ifMissed: 'Late work often loses points or gets a zero. Email your teacher before the deadline, not after.',
      checklist: [
        'Start at least 2 days early',
        'Check the exact time — 11:59 PM is not midnight in every system',
        'Submit, then reopen it to confirm it went through',
      ],
    },
    other: {
      label: 'Other',
      what: 'Any other important date — an appointment, a form, a payment, or a renewal.',
      ifMissed: 'It depends on the office. Call them the same day you notice and ask what your options are.',
      checklist: ['Write down who to contact', 'Set your reminder 3 days early', 'Keep the confirmation'],
    },
  },
};

const fa: Strings = {
  appName: 'رفیق مهلت‌ها',
  tagline: 'مهلت‌های کالج با کلمات ساده توضیح داده می‌شود — تا یک تاریخ پنهان پول شما را از بین نبرد.',
  addTitle: 'یک مهلت اضافه کنید',
  nameLabel: 'این چیست؟',
  namePlaceholder: 'مثلاً: درخواست بورسیه بسته می‌شود',
  dateLabel: 'آخرین روز',
  typeLabel: 'نوع',
  notesLabel: 'یادداشت شما (اختیاری)',
  notesPlaceholder: 'لینک، دفتر، یا هر چیزی که می‌خواهید به یاد داشته باشید',
  addButton: 'اضافه کردن مهلت',
  saveButton: 'ذخیره تغییرات',
  cancelButton: 'لغو',
  editButton: 'ویرایش',
  deleteButton: 'حذف',
  markDone: 'انجام شد',
  markNotDone: 'هنوز انجام نشده',
  doneBadge: 'انجام شد',
  emptyTitle: 'هنوز مهلتی نیست',
  emptyBody: 'اولین مهلت را در بالا اضافه کنید، یا از بسته آغازین زیر کپی کنید و تاریخ‌ها را به تاریخ‌های خود تغییر دهید.',
  starterTitle: 'بسته آغازین — مهلت‌های معمول کالج',
  starterBody: 'یکی را کپی کنید، بعد تاریخ را مطابق کالج خود تغییر دهید. تاریخ‌های اینجا مثال هستند، نه تاریخ‌های واقعی شما.',
  addStarter: 'به فهرست من اضافه کن',
  addedStarter: 'در فهرست شما است ✓',
  whatIsThis: 'این چیست',
  ifYouMissIt: 'اگر از دست بدهید',
  checklistTitle: 'قبل از آن روز',
  errorName: 'اول یک نام کوتاه بدهید.',
  errorDate: 'یک تاریخ واقعی انتخاب کنید.',
  summaryOverdue: 'گذشته',
  summaryWeek: 'این هفته',
  summaryDone: 'انجام‌شده',
  filterAll: 'همه',
  filterOpen: 'باقی‌مانده',
  filterDone: 'انجام‌شده',
  daysLeft: (n) => {
    if (n < 0) return `${-n} روز دیر شده`;
    if (n === 0) return 'امروز آخرین روز است';
    if (n === 1) return 'فردا — ۱ روز مانده';
    return `${n} روز مانده`;
  },
  guides: {
    aid: {
      label: 'پول / کمک مالی',
      what: 'پولی از دولت یا کالج شما که برای پرداخت صنف‌ها، کتاب‌ها، غذا یا ترانسپورت کمک می‌کند. بعضی از آن را باید هر سال دوباره درخواست کنید.',
      ifMissed: 'ممکن است پول تمام سمستر را از دست بدهید — حتی اگر واجد شرایط باشید. کمک کتاب و ترانسپورت اغلب ختم می‌شود و بعداً گرفته نمی‌شود.',
      checklist: [
        'پورتال کالج خود را باز کنید و وضعیت کمک مالی را ببینید',
        'به هر سوال «شرط برآورده‌نشده» پاسخ بدهید',
        'انتخاب کنید که پول برگشتی چطور به شما برسد (حساب بانکی خودتان)',
        'از صفحه تأیید عکس بگیرید',
      ],
    },
    registration: {
      label: 'ثبت‌نام / صنف‌ها',
      what: 'آخرین روز برای ثبت‌نام در صنف‌ها، پیوستن به فهرست انتظار، یا تغییر برنامه سمستر.',
      ifMissed: 'صنف‌ها پر می‌شوند. ممکن است از تمام‌وقت پایین بیایید، که کمک مالی شما را کم می‌کند و فارغ‌التحصیلی را دیر می‌کند.',
      checklist: [
        'ببینید حداقل ۱۲ واحد برای تمام‌وقت دارید',
        'جایگاه خود را در فهرست انتظار ببینید',
        'اگر چوکی خالی شد، در ۲۴ ساعت ثبت‌نام کنید',
        'از برنامه نهایی و مجموع واحدها عکس بگیرید',
      ],
    },
    scholarship: {
      label: 'بورسیه',
      what: 'پول رایگان برای تحصیل که پس نمی‌دهید. معمولاً یک درخواست، بورسیه‌های زیادی را یکجا پوشش می‌دهد.',
      ifMissed: 'درخواست برای آن سال بسته می‌شود. معمولاً حتی یک روز دیر هم قبول نمی‌شود.',
      checklist: [
        'بیانیه شخصی خود را زود بنویسید — تا روز آخر صبر نکنید',
        'ترانسکریپت غیررسمی خود را آماده کنید',
        'ارسال کنید، بعد ایمیل تأیید را چک کنید',
      ],
    },
    class: {
      label: 'کار صنفی',
      what: 'کار خانگی، پروژه، کوییز یا امتحان یکی از صنف‌های شما.',
      ifMissed: 'کار دیر اغلب نمره کم می‌کند یا صفر می‌شود. قبل از مهلت به استاد ایمیل بفرستید، نه بعد از آن.',
      checklist: [
        'حداقل ۲ روز زودتر شروع کنید',
        'ساعت دقیق را چک کنید — ۱۱:۵۹ شب در هر سیستم نیمه‌شب نیست',
        'ارسال کنید، بعد دوباره باز کنید تا مطمئن شوید رسیده است',
      ],
    },
    other: {
      label: 'دیگر',
      what: 'هر تاریخ مهم دیگر — یک قرار، یک فورم، یک پرداخت یا تمدید.',
      ifMissed: 'به دفتر مربوطه بستگی دارد. همان روزی که متوجه شدید زنگ بزنید و بپرسید چه راهی دارید.',
      checklist: ['بنویسید با کی تماس بگیرید', 'یادآوری را ۳ روز زودتر بگذارید', 'تأیید را نگه دارید'],
    },
  },
};

export const STRINGS: Record<Lang, Strings> = { en, fa };

export function isRtl(lang: Lang): boolean {
  return lang === 'fa';
}
