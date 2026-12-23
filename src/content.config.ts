import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    pages: defineCollection({
      type: 'page',
      source: { include: 'pages/*.md', prefix: '/' },
    }),
    // One entry per file: content/data/team/N-name.json
    team: defineCollection({
      type: 'data',
      source: 'data/team/*.json',
      schema: z.object({
        name: z.string(),
        role: z.string(),
        order: z.number(),
      }),
    }),
    settings: defineCollection({
      type: 'data',
      source: '_settings.json',
      schema: z.object({
        siteName: z.string(),
        email: z.string(),
        phone: z.string(),
        address: z.string(),
      }),
    }),
  },
})
