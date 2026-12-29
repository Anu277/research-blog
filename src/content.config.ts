import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['story', 'article', 'paper']),
    tags: z.array(z.string()).default([]),
    cover: z.string(),
    coverAlt: z.string(),
    featured: z.boolean().default(false),
    series: z.string().optional(),
    seriesOrder: z.number().optional(),
    related: z.array(z.string()).default([]),
    // paper only
    pdf: z.string().optional(),
    html: z.string().optional(),
    status: z.string().optional(),
  }),
});

export const collections = { posts };
