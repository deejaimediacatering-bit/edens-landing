import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog posts are Markdown files in src/content/blog/. See README for how to add one.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
