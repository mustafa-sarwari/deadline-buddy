export type Lang = 'en' | 'fa'; // fa = Dari (Persian script, RTL)
export type DeadlineType = 'aid' | 'registration' | 'scholarship' | 'class' | 'other';

export interface Deadline {
  id: string;
  name: string;
  /** ISO date, YYYY-MM-DD (local calendar day, no time zone games) */
  date: string;
  type: DeadlineType;
  notes: string;
  done: boolean;
  createdAt: number;
}

export const DEADLINE_TYPES: DeadlineType[] = ['aid', 'registration', 'scholarship', 'class', 'other'];
