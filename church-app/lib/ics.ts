// A small reader for the church's public Google Calendar feed (iCalendar).
// It handles single events, all-day events and weekly/daily repeats, which is
// what a parish calendar uses. Times with a TZID are read as the phone's local
// time: the parish and its members are both in Eastern time.

export type ChurchEvent = {
  id: string;
  title: string;
  start: Date;
  end?: Date;
  allDay: boolean;
  location?: string;
  description?: string;
};

type Raw = Record<string, { value: string; params: Record<string, string> }>;

const DAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

function unfold(text: string): string[] {
  return text.replace(/\r\n/g, '\n').replace(/\n[ \t]/g, '').split('\n');
}

function unescape(v: string) {
  return v.replace(/\\n/gi, '\n').replace(/\\,/g, ',').replace(/\\;/g, ';').replace(/\\\\/g, '\\');
}

export function parseDate(value: string, params: Record<string, string> = {}): { date: Date; allDay: boolean } {
  const m = value.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/);
  if (!m) return { date: new Date(NaN), allDay: false };
  const [, y, mo, d, h, mi, s, z] = m;
  if (params.VALUE === 'DATE' || h === undefined) {
    return { date: new Date(+y, +mo - 1, +d), allDay: true };
  }
  if (z) return { date: new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s)), allDay: false };
  return { date: new Date(+y, +mo - 1, +d, +h, +mi, +s), allDay: false };
}

function parseRule(rule: string) {
  const out: Record<string, string> = {};
  rule.split(';').forEach((p) => {
    const [k, v] = p.split('=');
    if (k && v) out[k] = v;
  });
  return out;
}

/** Every event that starts between `from` and `to`, sorted by start. */
export function parseICS(text: string, from: Date, to: Date): ChurchEvent[] {
  const events: ChurchEvent[] = [];
  let cur: Raw | null = null;

  for (const line of unfold(text)) {
    if (line === 'BEGIN:VEVENT') { cur = {}; continue; }
    if (line === 'END:VEVENT') {
      if (cur) expand(cur, from, to, events);
      cur = null;
      continue;
    }
    if (!cur) continue;
    const i = line.indexOf(':');
    if (i < 0) continue;
    const [name, ...paramParts] = line.slice(0, i).split(';');
    const params: Record<string, string> = {};
    paramParts.forEach((p) => {
      const [k, v] = p.split('=');
      if (k && v) params[k] = v;
    });
    cur[name] = { value: line.slice(i + 1), params };
  }
  return events.sort((a, b) => a.start.getTime() - b.start.getTime());
}

function expand(raw: Raw, from: Date, to: Date, out: ChurchEvent[]) {
  if (!raw.DTSTART || raw.STATUS?.value === 'CANCELLED') return;
  const { date: start, allDay } = parseDate(raw.DTSTART.value, raw.DTSTART.params);
  if (isNaN(start.getTime())) return;
  const end = raw.DTEND ? parseDate(raw.DTEND.value, raw.DTEND.params).date : undefined;
  const length = end ? end.getTime() - start.getTime() : 0;
  const base = {
    title: unescape(raw.SUMMARY?.value ?? 'Church event'),
    allDay,
    location: raw.LOCATION ? unescape(raw.LOCATION.value) : undefined,
    description: raw.DESCRIPTION ? unescape(raw.DESCRIPTION.value) : undefined,
  };
  const uid = raw.UID?.value ?? `${base.title}-${start.getTime()}`;
  const push = (s: Date) => {
    if (s >= from && s <= to) {
      out.push({ ...base, id: `${uid}-${s.getTime()}`, start: s, end: length ? new Date(s.getTime() + length) : undefined });
    }
  };

  if (!raw.RRULE) return push(start);

  const r = parseRule(raw.RRULE.value);
  const interval = Number(r.INTERVAL ?? 1);
  const until = r.UNTIL ? parseDate(r.UNTIL).date : to;
  const limit = until < to ? until : to;
  const maxCount = r.COUNT ? Number(r.COUNT) : Infinity;
  let count = 0;

  if (r.FREQ === 'DAILY') {
    for (let s = new Date(start); s <= limit && count < maxCount; s.setDate(s.getDate() + interval), count++) push(new Date(s));
    return;
  }
  if (r.FREQ === 'WEEKLY') {
    const days = r.BYDAY ? r.BYDAY.split(',').map((d) => DAYS.indexOf(d.slice(-2))) : [start.getDay()];
    const weekStart = new Date(start);
    weekStart.setDate(start.getDate() - start.getDay());
    for (let w = new Date(weekStart); w <= limit && count < maxCount; w.setDate(w.getDate() + 7 * interval)) {
      for (const d of [...days].sort()) {
        const s = new Date(w);
        s.setDate(w.getDate() + d);
        s.setHours(start.getHours(), start.getMinutes(), start.getSeconds());
        if (s < start || s > limit || count >= maxCount) continue;
        count++;
        push(s);
      }
    }
    return;
  }
  // Monthly and yearly repeats are rare on a parish calendar: show the first.
  push(start);
}
