# Nuxt Showcase Starter

GitHub template for small showcase websites. Pages are Markdown files assembled from Vue blocks, structured data lives in JSON files, and the result is exported as a static site for any Apache host.

Built with [Nuxt 4](https://nuxt.com), [Nuxt Content](https://content.nuxt.com), [Nuxt Studio](https://nuxt.studio), [Nuxt Image](https://image.nuxt.com), [Nuxt Fonts](https://fonts.nuxt.com) and [Tailwind CSS 4](https://tailwindcss.com).

## Create a site

1. Click **Use this template** > **Create a new repository** on GitHub.
2. Clone your new repository, then start it:

   ```bash
   cd your-repo/src
   pnpm install
   pnpm dev
   ```

3. Open `http://localhost:3000`.

You need Node.js `^22.22.3`, `^24.15.0` or `>=26`, and [pnpm](https://pnpm.io) 10. The Nuxt project lives in `src/`: run every command from there. All paths below are relative to it.

Then make it yours:

| What | Where |
| --- | --- |
| Site name, email, phone, address | `content/_settings.json` |
| Example pages | `content/pages/` |
| Example data | `content/data/team/` |
| Styles | `app/assets/css/main.css` |
| Page language (`fr`) | `nuxt.config.ts` |
| Favicon | `public/favicon.ico` |
| Project name | `package.json` |

Finally, replace this README with your own.

## How it works

Developers build blocks, editors assemble them in pages. Each kind of content has its place:

| Content | Where | Example |
| --- | --- | --- |
| Text and page layout | Markdown, `content/pages/` | A hero followed by a list of services |
| Repeated or shared data | JSON, `content/data/` | Team members, a menu, opening hours |
| Site-wide values | JSON, `content/_settings.json` | Phone number shown in the footer |
| Design and logic | Vue, `app/components/` | How a team member is displayed |

If a text appears once, write it in the page. If it is a list of similar items, or is used in several places, put it in JSON.

## Pages

Each file directly in `content/pages/` is a page, added to the menu automatically. The number sets the menu order and is left out of the URL: `1.index.md` is `/`, `2.about.md` is `/about`.

```md
---
title: About
description: Used by search engines
navigation:
  title: Menu label, if different from the title
seo:
  title: Browser tab title, if different from the title
---

::hero{title="About us" button-text="Contact us" button-link="mailto:contact@example.com"}
Text in **Markdown**.
::
```

To organise pages in subfolders, change `pages/*.md` to `pages/**/*.md` in `content.config.ts`. Give each subfolder an `index.md`: the menu links to it, and the build fails if it is missing. The header only shows the first menu level, so adapt `AppHeader.vue` if you need submenus.

## Blocks

A block is a Vue component in `app/components/content/`. `TeamList.vue` is written `::team-list` in Markdown.

| Block | Props | Content |
| --- | --- | --- |
| `hero` | `title`, `button-text` and `button-link` (optional) | Text |
| `simple-text` | `title` | Text |
| `service-list` | `title` | `service-item` blocks |
| `service-item` | `title` | Text |
| `team-list` | `title` | None, reads `content/data/team/` |

Nested blocks take one more colon:

```md
::service-list{title="Our services"}
  :::service-item{title="Consulting"}
  Describe this service.
  :::
::
```

When a block has many props, write them as YAML:

```md
::hero
---
title: About us
button-text: Contact us
button-link: mailto:contact@example.com
---
Text in **Markdown**.
::
```

To add a block, create the component with typed props, and a `<slot />` if it receives Markdown. Components that are not meant to be used in pages, such as a card used inside a block, go in `app/components/`.

## Data-driven blocks

Some blocks read JSON files instead of receiving their content from the page. The `team` example shows the whole chain.

**1. Write the data**, one file per entry, in `content/data/team/1-camille-martin.json`:

```json
{
  "name": "Camille Martin",
  "role": "Fondatrice",
  "order": 1
}
```

**2. Declare the collection** and its schema in `content.config.ts`:

```ts
team: defineCollection({
  type: 'data',
  source: 'data/team/*.json',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    order: z.number(),
  }),
}),
```

**3. Query it in a block**, `app/components/content/TeamList.vue`:

```ts
const { data: team } = await useAsyncData('team', () =>
  queryCollection('team').order('order', 'ASC').all())
```

**4. Place the block in a page:**

```md
::team-list{title="Our team"}
::
```

To add a team member, you now only need a new JSON file.

### Conventions

- Each JSON file contains an object, not an array. For a grouped list, such as a menu category and its dishes, use one file per group with an `items` array.
- Sort with an `order` field. The number in the file name only keeps the folder tidy.
- Mark fields that can be missing with `.optional()` in the schema, and handle their absence in the component.
- To link two collections, give entries a `slug` and reference it. For example, a schedule entry with `"location": "town-hall"` points to the location whose `slug` is `town-hall`.
- Reuse the same `useAsyncData` key when several components run the same query. If a query is used often, move it to a composable, like `useSettings()`.

### Settings

`content/_settings.json` is a collection with a single entry, read with `useSettings()`:

```vue
<script setup lang="ts">
const { data: settings } = await useSettings()
</script>

<template>
  <p>{{ settings?.phone }}</p>
</template>
```

To add a setting, add it to both the JSON file and the `settings` schema in `content.config.ts`.

### Values that depend on the date

Pages are generated once, at build time. Anything based on the current date, such as "open now" or "next event", must be computed in the browser, inside `onMounted`.

## Nuxt Studio

Studio is a visual editor for the files in `content/`. While `pnpm dev` is running, open it with the floating button at the bottom left of the page. It edits Markdown pages and blocks visually, and JSON files through forms generated from the collection schemas.

- Studio writes directly to your local files. Commit them to keep your changes.
- Studio reformats the Markdown files it saves: props can be reordered or switch between the inline and YAML syntax. The content stays the same, but the Git diff can be large, so commit your own changes first.
- Studio is optional. To disable it, remove `'nuxt-studio'` from `modules` in `nuxt.config.ts` and edit the files by hand. Everything else works the same.
- Studio only works locally here, as online editing requires a server. The warnings about its repository and authentication during `pnpm generate` can be ignored.

## Deploy

```bash
pnpm generate
```

The static site is written to `.output/public/`. The command fails if a page links to an internal page that does not exist: the error names the missing page and where it is linked from.

To check it locally, run `pnpm dlx serve .output/public` (`pnpm preview` does not work with a static build).

Upload the contents to the root of your domain, adjusting the user, host and path:

```bash
rsync -avz .output/public/ user@example.com:/path/to/www/
```

If you use SFTP instead, include hidden files: `.htaccess` sets up the 404 page on Apache.

## License

Created by [Bastien Labelle](https://bastienlabelle.fr) and released under the [MIT License](LICENSE).

The license covers the starter. The content and design you add to your own site remain yours.
