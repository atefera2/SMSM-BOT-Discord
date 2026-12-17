import { calendar } from '@/constants/church';
import { parseICS, type ChurchEvent } from '@/lib/ics';
import { weeklyEvents } from '@/lib/schedule';
import { insert, select, supabaseConfigured } from '@/lib/supabase';
import { previewAnnouncements, previewEvents, previewYouth } from '@/lib/preview';

export type Announcement = { id: string | number; title: string; body: string; created_at: string };

export type YouthTopic = {
  id: string | number;
  meeting_date: string; // YYYY-MM-DD
  title: string;
  reading: string; // e.g. "Galatians 4:19"
  verse?: string | null; // the verse itself, shown in the scripture style
  summary: string;
  questions: string[];
};

export type InquiryKind = 'festival' | 'general';
export type Inquiry = { kind: InquiryKind; topic: string; name: string; email: string; message: string };

/** Result plus where it came from, so screens can say when they show preview content. */
export type Loaded<T> = { data: T; source: 'live' | 'preview' | 'schedule' };

export async function getAnnouncements(): Promise<Loaded<Announcement[]>> {
  if (!supabaseConfigured) return { data: previewAnnouncements, source: 'preview' };
  const data = await select<Announcement>('announcements', 'select=id,title,body,created_at&order=created_at.desc&limit=20');
  return { data, source: 'live' };
}

export async function getYouthTopics(): Promise<Loaded<YouthTopic[]>> {
  if (!supabaseConfigured) return { data: previewYouth, source: 'preview' };
  const data = await select<YouthTopic>(
    'youth_topics',
    'select=id,meeting_date,title,reading,verse,summary,questions&published=eq.true&order=meeting_date.desc&limit=60',
  );
  return { data, source: 'live' };
}

/** This week's topic: the first one on or after today, else the latest. */
export function currentTopic(topics: YouthTopic[], now = new Date()): YouthTopic | undefined {
  const pad = (n: number) => String(n).padStart(2, '0');
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const upcoming = topics.filter((t) => t.meeting_date >= today).sort((a, b) => a.meeting_date.localeCompare(b.meeting_date));
  return upcoming[0] ?? topics[0];
}

export async function getEvents(days = 60): Promise<Loaded<ChurchEvent[]>> {
  const from = new Date();
  from.setHours(0, 0, 0, 0);
  const to = new Date(from);
  to.setDate(from.getDate() + days);
  try {
    const res = await fetch(calendar.icsUrl);
    if (!res.ok) throw new Error(String(res.status));
    const events = parseICS(await res.text(), from, to);
    if (events.length) return { data: events, source: 'live' };
  } catch {
    // Offline, or the web preview (Google's feed doesn't allow browser requests).
  }
  const fallback = [...weeklyEvents(from, days), ...previewEvents.filter((e) => e.start >= from && e.start <= to)];
  return { data: fallback.sort((a, b) => a.start.getTime() - b.start.getTime()), source: 'schedule' };
}

export async function sendInquiry(inquiry: Inquiry): Promise<'saved' | 'not-configured'> {
  if (!supabaseConfigured) return 'not-configured';
  await insert('inquiries', inquiry);
  return 'saved';
}
