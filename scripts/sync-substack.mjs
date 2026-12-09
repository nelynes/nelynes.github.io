// Pulls the latest posts from the Retro Nelynes Substack RSS feed and merges
// them into src/data/substack-posts.json. Posts are only ever added or
// updated, never removed, so older reviews stay on the site after they drop
// out of the feed (Substack's feed only lists the newest ~20 posts).
//
// Run: node scripts/sync-substack.mjs
// The daily GitHub Action runs this before building the site.

import { readFile, writeFile } from 'node:fs/promises';
import { XMLParser } from 'fast-xml-parser';

const FEED_URL = process.env.SUBSTACK_FEED_URL ?? 'https://retronelynes.substack.com/feed';
const OUT = new URL('../src/data/substack-posts.json', import.meta.url);

const text = (v) => (v == null ? '' : typeof v === 'object' ? String(v['#text'] ?? '') : String(v)).trim();
const isImage = (url, type = '') => /^image\//.test(type) || /\.(png|jpe?g|gif|webp|avif)(\?|$)/i.test(url);

function toPost(item, fallbackImage) {
  const title = text(item.title);
  const enclosures = [item.enclosure].flat().filter(Boolean);
  const img = enclosures.find((e) => isImage(e['@_url'] ?? '', e['@_type']));
  // Title conventions: "Mini-Review: Game (GBC)", "Tate-Review: Game (WS)".
  const series = (title.match(/^([\w-]*Review)\s*[:\-–]/i) ?? [])[1] ?? 'Review';
  const platform = (title.match(/\(([^()]+)\)\s*(?:-.*)?$/) ?? [])[1] ?? '';
  const game = title.replace(/^[\w-]*Review\s*[:\-–]\s*/i, '');
  return {
    title,
    game,
    series,
    platform,
    subtitle: text(item.description),
    url: text(item.link),
    date: new Date(text(item.pubDate)).toISOString(),
    image: img ? img['@_url'] : fallbackImage,
  };
}

const res = await fetch(FEED_URL, { headers: { 'user-agent': 'retro-nelynes-site-sync' } });
if (!res.ok) throw new Error(`Feed request failed: ${res.status}`);
const xml = new XMLParser({ ignoreAttributes: false, cdataPropName: false }).parse(await res.text());
const channel = xml.rss.channel;
const fallbackImage = text(channel.image?.url);
const fresh = [channel.item].flat().filter(Boolean).map((i) => toPost(i, fallbackImage));

let existing = [];
try { existing = JSON.parse(await readFile(OUT, 'utf8')); } catch {}
const byUrl = new Map(existing.map((p) => [p.url, p]));
let added = 0;
for (const p of fresh) { if (!byUrl.has(p.url)) added++; byUrl.set(p.url, p); }
const merged = [...byUrl.values()].sort((a, b) => b.date.localeCompare(a.date));

await writeFile(OUT, JSON.stringify(merged, null, 2) + '\n');
console.log(`Substack: ${fresh.length} in feed, ${added} new, ${merged.length} total.`);
