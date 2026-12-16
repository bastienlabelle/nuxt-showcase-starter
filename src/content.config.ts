import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    pages: defineCollection({
      type: 'page',
      source: { include: 'pages/*.md', prefix: '/' },
    }),
    settings: defineCollection({
      type: 'data',
      source: '_settings.json',
      schema: z.object({
        siteName: z.string(),
        email: z.string(),
        phone: z.string(),
        address: z.string(),
        nav: z.array(z.object({ label: z.string(), to: z.string() })),
      }),
    }),
  },
})
