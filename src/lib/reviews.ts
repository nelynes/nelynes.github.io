import { getCollection } from 'astro:content';
import substack from '../data/substack-posts.json';
import { url } from '../consts';

export const SUBSTACK = {
  url: 'https://retronelynes.substack.com',
  embed: 'https://retronelynes.substack.com/embed',
};

export type ReviewItem = {
  title: string;
  game: string;
  series: string;
  platform: string;
  summary: string;
  date: Date;
  image?: string;
  href: string;
  external: boolean;
};

/** Substack posts plus any reviews written directly on the site, newest first. */
export async function getAllReviews(): Promise<ReviewItem[]> {
  const fromSubstack: ReviewItem[] = substack.map((p) => ({
    title: p.title,
    game: p.game,
    series: p.series,
    platform: p.platform,
    summary: p.subtitle,
    date: new Date(p.date),
    image: p.image,
    href: p.url,
    external: true,
  }));
  const local: ReviewItem[] = (await getCollection('reviews')).map((r) => ({
    title: r.data.title,
    game: r.data.title,
    series: r.data.series,
    platform: r.data.platform,
    summary: r.data.summary,
    date: r.data.date,
    image: r.data.cover && url(r.data.cover),
    href: url(`/reviews/${r.id}/`),
    external: false,
  }));
  return [...fromSubstack, ...local].sort((a, b) => +b.date - +a.date);
}
