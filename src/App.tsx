import { useEffect, useMemo, useState } from 'react';
import type { Deadline, DeadlineType, Lang } from './lib/types';
import { DEADLINE_TYPES } from './lib/types';
import {
  LANG_KEY,
  daysLeft,
  loadDeadlines,
  makeDeadline,
  saveDeadlines,
  sortDeadlines,
  summarize,
  urgency,
  validateInput,
} from './lib/deadlines';
import { STRINGS, isRtl } from './lib/i18n';
import { STARTER_PACK, dateInDays } from './lib/starterPack';

type Filter = 'all' | 'open' | 'done';

const URGENCY_STYLE: Record<string, string> = {
  overdue: 'bg-red-100 text-red-800 border-red-300',
  today: 'bg-red-600 text-white border-red-600',
  soon: 'bg-amber-100 text-amber-900 border-amber-300',
  later: 'bg-teal-50 text-teal-900 border-teal-200',
  done: 'bg-gray-100 text-gray-500 border-gray-200',
};

function initialLang(): Lang {
  try {
    return localStorage.getItem(LANG_KEY) === 'fa' ? 'fa' : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [deadlines, setDeadlines] = useState<Deadline[]>(() => loadDeadlines(localStorage));
  const [filter, setFilter] = useState<Filter>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', date: '', type: 'aid' as DeadlineType, notes: '' });
  const [error, setError] = useState<'name' | 'date' | null>(null);

  const t = STRINGS[lang];
  const summary = useMemo(() => summarize(deadlines), [deadlines]);
  const visible = useMemo(
    () =>
      sortDeadlines(deadlines).filter((d) =>
        filter === 'all' ? true : filter === 'done' ? d.done : !d.done,
      ),
    [deadlines, filter],
  );

  useEffect(() => saveDeadlines(localStorage, deadlines), [deadlines]);
  useEffect(() => {
    document.documentElement.lang = lang === 'fa' ? 'fa' : 'en';
    document.documentElement.dir = isRtl(lang) ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  function submitForm(e: React.FormEvent) {
    e.preventDefault();
    const problem = validateInput(form);
    setError(problem);
    if (problem) return;
    if (editingId) {
      setDeadlines((list) =>
        list.map((d) =>
          d.id === editingId
            ? { ...d, name: form.name.trim(), date: form.date, type: form.type, notes: form.notes.trim() }
            : d,
        ),
      );
      setEditingId(null);
    } else {
      setDeadlines((list) => [...list, makeDeadline(form)]);
    }
    setForm({ name: '', date: '', type: 'aid', notes: '' });
  }

  function startEdit(d: Deadline) {
    setEditingId(d.id);
    setForm({ name: d.name, date: d.date, type: d.type, notes: d.notes });
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function addStarter(key: string) {
    const item = STARTER_PACK.find((s) => s.key === key);
    if (!item) return;
    setDeadlines((list) => [
      ...list,
      makeDeadline({ name: item.name[lang], date: dateInDays(item.inDays), type: item.type }),
    ]);
  }

  const starterOnList = (key: string) => {
    const item = STARTER_PACK.find((s) => s.key === key);
    if (!item) return false;
    return deadlines.some((d) => d.name === item.name.en || d.name === item.name.fa);
  };

  const inputClass =
    'w-full rounded-lg border border-teal-200 bg-white px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-teal-600';

  return (
    <div className="mx-auto min-h-screen w-full max-w-2xl px-4 pb-16">
      <header className="pt-8 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold text-teal-800">📅 {t.appName}</h1>
            <p className="mt-1 text-gray-600">{t.tagline}</p>
          </div>
          <div className="flex shrink-0 overflow-hidden rounded-full border border-teal-700" role="group" aria-label="Language">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-3 py-1.5 text-sm font-semibold ${lang === 'en' ? 'bg-teal-700 text-white' : 'bg-white text-teal-800'}`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang('fa')}
              className={`px-3 py-1.5 text-sm font-semibold ${lang === 'fa' ? 'bg-teal-700 text-white' : 'bg-white text-teal-800'}`}
            >
              دری
            </button>
          </div>
        </div>
        {summary.total > 0 && (
          <div className="mt-4 flex flex-wrap gap-2 text-sm font-medium">
            {summary.overdue > 0 && (
              <span className="rounded-full bg-red-100 px-3 py-1 text-red-800">
                ⚠ {summary.overdue} {t.summaryOverdue}
              </span>
            )}
            <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-900">
              ⏰ {summary.thisWeek} {t.summaryWeek}
            </span>
            <span className="rounded-full bg-teal-100 px-3 py-1 text-teal-900">
              ✓ {summary.done} {t.summaryDone}
            </span>
          </div>
        )}
      </header>

      <form onSubmit={submitForm} className="rounded-2xl border border-teal-100 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold">{editingId ? t.editButton : t.addTitle}</h2>
        <label className="mb-3 block">
          <span className="mb-1 block text-sm font-medium text-gray-700">{t.nameLabel}</span>
          <input
            className={inputClass}
            value={form.name}
            placeholder={t.namePlaceholder}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </label>
        <div className="mb-3 grid grid-cols-2 gap-3">
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-gray-700">{t.dateLabel}</span>
            <input
              type="date"
              className={inputClass}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-gray-700">{t.typeLabel}</span>
            <select
              className={inputClass}
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value as DeadlineType })}
            >
              {DEADLINE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {t.guides[type].label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="mb-3 block">
          <span className="mb-1 block text-sm font-medium text-gray-700">{t.notesLabel}</span>
          <input
            className={inputClass}
            value={form.notes}
            placeholder={t.notesPlaceholder}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
        </label>
        {error && <p className="mb-3 text-sm font-medium text-red-700">{error === 'name' ? t.errorName : t.errorDate}</p>}
        <div className="flex gap-2">
          <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2.5 font-semibold text-white hover:bg-teal-800">
            {editingId ? t.saveButton : t.addButton}
          </button>
          {editingId && (
            <button
              type="button"
              className="rounded-lg border border-gray-300 px-4 py-2.5 font-medium"
              onClick={() => {
                setEditingId(null);
                setForm({ name: '', date: '', type: 'aid', notes: '' });
              }}
            >
              {t.cancelButton}
            </button>
          )}
        </div>
      </form>

      <div className="mt-6 flex gap-2" role="group" aria-label="Filter">
        {(
          [
            ['all', t.filterAll],
            ['open', t.filterOpen],
            ['done', t.filterDone],
          ] as [Filter, string][]
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
              filter === value ? 'bg-teal-700 text-white' : 'bg-white text-teal-800 border border-teal-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <main className="mt-4 space-y-3">
        {visible.length === 0 && (
          <div className="rounded-2xl border border-dashed border-teal-300 bg-white p-6 text-center">
            <p className="text-lg font-semibold">{t.emptyTitle}</p>
            <p className="mt-1 text-gray-600">{t.emptyBody}</p>
          </div>
        )}
        {visible.map((d) => {
          const left = daysLeft(d.date);
          const guide = t.guides[d.type];
          const expanded = expandedId === d.id;
          return (
            <article key={d.id} className={`rounded-2xl border bg-white p-4 shadow-sm ${d.done ? 'opacity-60' : ''}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className={`font-semibold ${d.done ? 'line-through' : ''}`}>{d.name}</h3>
                  <p className="text-sm text-gray-500">
                    {guide.label} · {d.date}
                  </p>
                  {d.notes && <p className="mt-1 text-sm text-gray-600">{d.notes}</p>}
                </div>
                <span className={`shrink-0 rounded-full border px-3 py-1 text-sm font-bold ${URGENCY_STYLE[urgency(d)]}`}>
                  {d.done ? `✓ ${t.doneBadge}` : left !== null ? t.daysLeft(left) : d.date}
                </span>
              </div>

              <button
                type="button"
                className="mt-2 text-sm font-semibold text-teal-700 underline"
                onClick={() => setExpandedId(expanded ? null : d.id)}
                aria-expanded={expanded}
              >
                {t.whatIsThis} {expanded ? '▲' : '▼'}
              </button>
              {expanded && (
                <div className="mt-2 space-y-3 rounded-xl bg-teal-50 p-3 text-sm leading-relaxed">
                  <p>{guide.what}</p>
                  <p>
                    <strong>{t.ifYouMissIt}:</strong> {guide.ifMissed}
                  </p>
                  <div>
                    <strong>{t.checklistTitle}</strong>
                    <ul className="mt-1 list-disc space-y-1 ps-5">
                      {guide.checklist.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                <button
                  type="button"
                  className="rounded-lg bg-teal-700 px-3 py-1.5 font-semibold text-white hover:bg-teal-800"
                  onClick={() => setDeadlines((list) => list.map((x) => (x.id === d.id ? { ...x, done: !x.done } : x)))}
                >
                  {d.done ? t.markNotDone : `✓ ${t.markDone}`}
                </button>
                <button type="button" className="rounded-lg border border-gray-300 px-3 py-1.5 font-medium" onClick={() => startEdit(d)}>
                  {t.editButton}
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-red-200 px-3 py-1.5 font-medium text-red-700"
                  onClick={() => setDeadlines((list) => list.filter((x) => x.id !== d.id))}
                >
                  {t.deleteButton}
                </button>
              </div>
            </article>
          );
        })}
      </main>

      <section className="mt-8 rounded-2xl border border-teal-100 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold">{t.starterTitle}</h2>
        <p className="mt-1 text-sm text-gray-600">{t.starterBody}</p>
        <ul className="mt-3 space-y-2">
          {STARTER_PACK.map((item) => {
            const onList = starterOnList(item.key);
            return (
              <li key={item.key} className="flex items-center justify-between gap-3 rounded-xl bg-teal-50 px-3 py-2.5">
                <span className="text-sm font-medium">
                  {item.name[lang]}
                  <span className="block text-xs font-normal text-gray-500">
                    {t.guides[item.type].label} · {dateInDays(item.inDays)}
                  </span>
                </span>
                <button
                  type="button"
                  disabled={onList}
                  onClick={() => addStarter(item.key)}
                  className="shrink-0 rounded-lg bg-teal-700 px-3 py-1.5 text-sm font-semibold text-white disabled:bg-gray-300 disabled:text-gray-600"
                >
                  {onList ? t.addedStarter : t.addStarter}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <footer className="mt-8 text-center text-xs text-gray-500">
        Deadline Buddy · Cosmo Hacks 2026 · Your list is saved only in this browser — no account, no server.
      </footer>
    </div>
  );
}
