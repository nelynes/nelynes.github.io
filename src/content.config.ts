import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TYPES, AREAS, STATUSES } from './consts';

const link = z.object({ label: z.string(), url: z.string() });

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    type: z.enum(Object.keys(TYPES) as [keyof typeof TYPES, ...(keyof typeof TYPES)[]]),
    platforms: z.array(z.string()).default([]),
    areas: z.array(z.enum(AREAS)).default([]),
    status: z.enum(STATUSES),
    cover: z.string().optional(), // path under /public, e.g. /covers/metal-max-2.png
    links: z.array(link).default([]),
    updated: z.coerce.date(),
    featured: z.boolean().default(false),
  }),
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: z.object({
    title: z.string(),
    series: z.string().default('Review'),
    platform: z.string(),
    cover: z.string().optional(), // path under /public
    date: z.coerce.date(),
    summary: z.string(),
    verdict: z.string().optional(),
    links: z.array(link).default([]),
  }),
});

export const collections = { projects, reviews };
