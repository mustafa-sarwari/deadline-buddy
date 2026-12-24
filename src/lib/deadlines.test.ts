import { describe, expect, it } from 'vitest';
import {
  daysLeft,
  loadDeadlines,
  makeDeadline,
  parseDate,
  parseStored,
  saveDeadlines,
  sortDeadlines,
  summarize,
  urgency,
  validateInput,
} from './deadlines';
import { STRINGS } from './i18n';
import { STARTER_PACK, dateInDays } from './starterPack';
import { DEADLINE_TYPES } from './types';

const TODAY = new Date(2027, 0, 10); // Jan 10, 2027 local

describe('parseDate', () => {
  it('parses a real date', () => {
    expect(parseDate('2027-01-18')?.getDate()).toBe(18);
  });
  it('rejects overflow and garbage', () => {
    expect(parseDate('2027-02-31')).toBeNull();
    expect(parseDate('18/01/2027')).toBeNull();
    expect(parseDate('')).toBeNull();
  });
});

describe('daysLeft / urgency', () => {
  it('counts calendar days, ignoring time of day', () => {
    expect(daysLeft('2027-01-18', TODAY)).toBe(8);
    expect(daysLeft('2027-01-10', new Date(2027, 0, 10, 23, 59))).toBe(0);
    expect(daysLeft('2027-01-09', TODAY)).toBe(-1);
    expect(daysLeft('nope', TODAY)).toBeNull();
  });
  it('classifies urgency', () => {
    const d = (date: string, done = false) => ({ date, done });
    expect(urgency(d('2027-01-01'), TODAY)).toBe('overdue');
    expect(urgency(d('2027-01-10'), TODAY)).toBe('today');
    expect(urgency(d('2027-01-17'), TODAY)).toBe('soon');
    expect(urgency(d('2027-02-01'), TODAY)).toBe('later');
    expect(urgency(d('2027-01-01', true), TODAY)).toBe('done');
  });
});

describe('sortDeadlines', () => {
  it('open soonest first, done last', () => {
    const a = makeDeadline({ name: 'Later', date: '2027-02-01', type: 'other' }, 1);
    const b = makeDeadline({ name: 'Sooner', date: '2027-01-12', type: 'aid' }, 2);
    const c = { ...makeDeadline({ name: 'Done early', date: '2027-01-11', type: 'class' }, 3), done: true };
    expect(sortDeadlines([a, c, b]).map((x) => x.name)).toEqual(['Sooner', 'Later', 'Done early']);
  });
});

describe('validateInput', () => {
  it('requires name and real date', () => {
    expect(validateInput({ name: '  ', date: '2027-01-18', type: 'aid' })).toBe('name');
    expect(validateInput({ name: 'X', date: '2027-13-01', type: 'aid' })).toBe('date');
    expect(validateInput({ name: 'X', date: '2027-01-18', type: 'aid' })).toBeNull();
  });
});

describe('storage round-trip', () => {
  it('saves and loads, and survives corrupt data', () => {
    const store = new Map<string, string>();
    const fake = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
    };
    const item = makeDeadline({ name: 'Scholarship', date: '2027-02-19', type: 'scholarship' });
    saveDeadlines(fake, [item]);
    expect(loadDeadlines(fake)).toEqual([item]);
    expect(parseStored('{broken json')).toEqual([]);
    expect(parseStored('{"not":"an array"}')).toEqual([]);
    expect(parseStored(JSON.stringify([{ id: 1 }, item]))).toEqual([item]);
    expect(parseStored(null)).toEqual([]);
  });
});

describe('summarize', () => {
  it('counts overdue / this week / done', () => {
    const list = [
      makeDeadline({ name: 'Late', date: '2027-01-01', type: 'aid' }),
      makeDeadline({ name: 'Soon', date: '2027-01-12', type: 'aid' }),
      { ...makeDeadline({ name: 'Done', date: '2027-01-01', type: 'aid' }), done: true },
      makeDeadline({ name: 'Far', date: '2027-03-01', type: 'aid' }),
    ];
    expect(summarize(list, TODAY)).toEqual({ total: 4, overdue: 1, thisWeek: 1, done: 1 });
  });
});

describe('i18n completeness', () => {
  it('every type has a guide in both languages with a checklist', () => {
    for (const lang of ['en', 'fa'] as const) {
      for (const type of DEADLINE_TYPES) {
        const g = STRINGS[lang].guides[type];
        expect(g.label.length).toBeGreaterThan(0);
        expect(g.what.length).toBeGreaterThan(10);
        expect(g.ifMissed.length).toBeGreaterThan(10);
        expect(g.checklist.length).toBeGreaterThanOrEqual(3);
      }
      expect(STRINGS[lang].daysLeft(0).length).toBeGreaterThan(0);
      expect(STRINGS[lang].daysLeft(-2)).toContain('2');
    }
  });
});

describe('starter pack', () => {
  it('has unique keys, both languages, and future example dates', () => {
    expect(new Set(STARTER_PACK.map((s) => s.key)).size).toBe(STARTER_PACK.length);
    for (const s of STARTER_PACK) {
      expect(s.name.en.length).toBeGreaterThan(0);
      expect(s.name.fa.length).toBeGreaterThan(0);
      expect(daysLeft(dateInDays(s.inDays, TODAY), TODAY)).toBe(s.inDays);
    }
  });
});
