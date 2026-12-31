import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string(),
        url: z.string().url().optional(),
        repo: z.string().url().optional(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        order: z.number().optional(),
        status: z.enum(['live', 'in progress', 'prototype', 'paused', 'idea']),
      })
      .refine((data) => !data.cover || data.coverAlt, 'A cover needs a coverAlt text'),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      cover: image().optional(),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects, blog };
