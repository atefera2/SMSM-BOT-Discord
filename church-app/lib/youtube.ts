import { youtube } from '@/constants/church';

export type Sermon = {
  id: string; // YouTube video id
  title: string;
  published: string; // ISO date
  thumbnail: string;
  description: string;
};

const decode = (s: string) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1].trim()) : '';
};

/** Parse YouTube's channel feed (Atom XML) into sermons, newest first. */
export function parseFeed(xml: string): Sermon[] {
  const entries = xml.split('<entry>').slice(1);
  return entries
    .map((e) => {
      const id = tag(e, 'yt:videoId');
      const thumb = e.match(/<media:thumbnail[^>]*url="([^"]+)"/);
      return {
        id,
        title: tag(e, 'title'),
        published: tag(e, 'published'),
        thumbnail: thumb ? thumb[1] : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        description: tag(e, 'media:description'),
      };
    })
    .filter((s) => s.id)
    .sort((a, b) => b.published.localeCompare(a.published));
}

export async function fetchSermons(): Promise<Sermon[]> {
  const res = await fetch(youtube.feedUrl);
  if (!res.ok) throw new Error(`YouTube feed: ${res.status}`);
  return parseFeed(await res.text());
}

export const embedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0&modestbranding=1`;
