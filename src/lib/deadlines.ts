import type { Deadline, DeadlineType } from './types';
import { DEADLINE_TYPES } from './types';

export const STORAGE_KEY = 'deadline-buddy:v1';
export const LANG_KEY = 'deadline-buddy:lang';

/** Parse YYYY-MM-DD as a local calendar date. Returns null if invalid. */
export function parseDate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const [, y, mo, d] = m;
  const date = new Date(Number(y), Number(mo) - 1, Number(d));
  // Reject overflow like 2027-02-31 rolling into March.
  if (date.getFullYear() !== Number(y) || date.getMonth() !== Number(mo) - 1 || date.getDate() !== Number(d)) {
    return null;
  }
  return date;
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** Whole calendar days from `today` until the deadline date. Negative = past. */
export function daysLeft(date: string, today: Date = new Date()): number | null {
  const target = parseDate(date);
  if (!target) return null;
  const ms = startOfDay(target).getTime() - startOfDay(today).getTime();
  return Math.round(ms / 86_400_000);
}

export type Urgency = 'done' | 'overdue' | 'today' | 'soon' | 'later';

export function urgency(deadline: Pick<Deadline, 'date' | 'done'>, today: Date = new Date()): Urgency {
  if (deadline.done) return 'done';
  const left = daysLeft(deadline.date, today);
  if (left === null) return 'later';
  if (left < 0) return 'overdue';
  if (left === 0) return 'today';
  if (left <= 7) return 'soon';
  return 'later';
}

/** Open deadlines first (soonest first), done ones last. Stable for equal dates. */
export function sortDeadlines(list: Deadline[]): Deadline[] {
  return [...list].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    return a.createdAt - b.createdAt;
  });
}

export function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export interface DeadlineInput {
  name: string;
  date: string;
  type: DeadlineType;
  notes?: string;
}

export function makeDeadline(input: DeadlineInput, now: number = Date.now()): Deadline {
  return {
    id: newId(),
    name: input.name.trim(),
    date: input.date,
    type: input.type,
    notes: (input.notes ?? '').trim(),
    done: false,
    createdAt: now,
  };
}

/** Returns an error code, or null when the input is usable. */
export function validateInput(input: DeadlineInput): 'name' | 'date' | null {
  if (!input.name.trim()) return 'name';
  if (!parseDate(input.date)) return 'date';
  return null;
}

function isDeadline(value: unknown): value is Deadline {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === 'string' &&
    typeof v.name === 'string' &&
    typeof v.date === 'string' &&
    parseDate(v.date) !== null &&
    typeof v.type === 'string' &&
    (DEADLINE_TYPES as string[]).includes(v.type) &&
    typeof v.notes === 'string' &&
    typeof v.done === 'boolean' &&
    typeof v.createdAt === 'number'
  );
}

/** Parse whatever is in localStorage; bad data becomes an empty list, never a crash. */
export function parseStored(raw: string | null): Deadline[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isDeadline);
  } catch {
    return [];
  }
}

export function loadDeadlines(storage: Pick<Storage, 'getItem'>): Deadline[] {
  try {
    return parseStored(storage.getItem(STORAGE_KEY));
  } catch {
    return [];
  }
}

export function saveDeadlines(storage: Pick<Storage, 'setItem'>, list: Deadline[]): void {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Storage full/blocked: the app still works for this session.
  }
}

/** Summary counts for the header strip. */
export function summarize(list: Deadline[], today: Date = new Date()) {
  let overdue = 0;
  let thisWeek = 0;
  let done = 0;
  for (const d of list) {
    const u = urgency(d, today);
    if (u === 'done') done += 1;
    else if (u === 'overdue') overdue += 1;
    else if (u === 'today' || u === 'soon') thisWeek += 1;
  }
  return { total: list.length, overdue, thisWeek, done };
}
