// Content shown until Supabase is connected (see README). The announcements
// and dated events come from the parish's weekly email of Dec 16, 2026. The
// youth topic is an example of the format, built on the parish's 2026 vision verse.

import type { Announcement, YouthTopic } from '@/lib/data';
import type { ChurchEvent } from '@/lib/ics';

export const previewAnnouncements: Announcement[] = [
  {
    id: 'p1',
    title: 'Sunday School Fun Day',
    body: 'Saturday, Dec. 19, from 2 to 5 p.m. at the YMCA.',
    created_at: '2026-12-16T03:00:00Z',
  },
  {
    id: 'p2',
    title: 'New Year gathering and celebration',
    body: 'Thursday, Dec. 31, 7:30 p.m. to 12:30 a.m.',
    created_at: '2026-12-16T03:00:00Z',
  },
  {
    id: 'p3',
    title: 'Month of Kiahk',
    body: 'Vespers starts at 6 p.m., followed by the midnight praises. Hymns class is Saturday at 5 p.m. Please bring your children.',
    created_at: '2026-12-16T03:00:00Z',
  },
  {
    id: 'p4',
    title: 'Volunteers needed',
    body: 'We need help cleaning the church, members for the English choir, and volunteers to make the holy bread (Qorban). The Anba Abraam chapel renovation is in progress.',
    created_at: '2026-12-16T03:00:00Z',
  },
];

export const previewYouth: YouthTopic[] = [
  {
    id: 'y1',
    meeting_date: '2026-12-17',
    title: 'Until Christ is formed in you',
    reading: 'Galatians 4:19',
    verse: 'My little children, for whom I labor in birth again until Christ is formed in you.',
    summary:
      'Example topic. Our 2026 vision: to do like Him, speak like Him and look like Him. What does it look like for Christ to be formed in us at school, at work and at home?',
    questions: [
      'What is one habit that shapes you more than you expected?',
      'Where is it hardest to "speak like Him" this week?',
      'What would change if you prayed for the 3 and thanked God for the 12 every day?',
    ],
  },
];

const at = (y: number, m: number, d: number, h: number, min = 0) => new Date(y, m - 1, d, h, min);

export const previewEvents: ChurchEvent[] = [
  { id: 'e1', title: 'Sunday School Fun Day', start: at(2026, 12, 19, 14), end: at(2026, 12, 19, 17), allDay: false, location: 'YMCA' },
  { id: 'e2', title: 'New Year gathering', start: at(2026, 12, 31, 19, 30), end: at(2027, 1, 1, 0, 30), allDay: false },
];
