import { weekly, type Service } from '@/constants/church';
import type { ChurchEvent } from '@/lib/ics';

/** The next regular service after `now`. */
export function nextService(now = new Date()): { service: Service; at: Date } {
  let best: { service: Service; at: Date } | null = null;
  for (const service of weekly) {
    const at = new Date(now);
    at.setHours(service.hour, service.minute, 0, 0);
    at.setDate(now.getDate() + ((service.day - now.getDay() + 7) % 7));
    if (at <= now) at.setDate(at.getDate() + 7);
    if (!best || at < best.at) best = { service, at };
  }
  return best!;
}

/** The regular schedule laid out as events, for when the calendar can't load. */
export function weeklyEvents(from: Date, days: number): ChurchEvent[] {
  const out: ChurchEvent[] = [];
  for (let i = 0; i < days; i++) {
    const day = new Date(from);
    day.setDate(from.getDate() + i);
    for (const s of weekly.filter((w) => w.day === day.getDay())) {
      const start = new Date(day);
      start.setHours(s.hour, s.minute, 0, 0);
      if (start >= from) out.push({ id: `${s.title}-${start.getTime()}`, title: s.title, start, allDay: false, description: s.note });
    }
  }
  return out;
}

export const timeLabel = (d: Date) =>
  d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

export const dayLabel = (d: Date, now = new Date()) => {
  const a = new Date(d); a.setHours(0, 0, 0, 0);
  const b = new Date(now); b.setHours(0, 0, 0, 0);
  const diff = Math.round((a.getTime() - b.getTime()) / 864e5);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
};
