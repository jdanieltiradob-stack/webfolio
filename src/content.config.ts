import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './content/projects' }),
  schema: z.object({
    title: z.string(),
    name: z.string().optional(),
    label: z.string().optional(),
    status: z.string(),
    role: z.string(),
    year: z.string(),
    tools: z.array(z.string()),
    summary: z.string(),
    order: z.number().default(99),
    featured: z.boolean().default(false),
    publish: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './content' }),
  schema: z.object({}).passthrough(),
});

export const collections = { projects, pages };
