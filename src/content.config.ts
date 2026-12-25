import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.enum([
      'Luxury Hotel',
      'Fashion TVC',
      'Enterprise TVC',
      'Corporate Interview',
      'Event Live Streaming',
      'Film & Media',
      'Events',
      'Livestream',
      'AI Production'
    ]),
    client: z.string().optional(),
    location: z.string().optional(),
    year: z.number().optional(),
    order: z.number().default(99),
    cover: z.string().optional(),
    storyboard: z.string().optional(),
    videoUrl: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false)
  })
});

export const collections = { projects };
