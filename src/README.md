# Nuxt Showcase Starter

Static showcase website: Nuxt 4, Nuxt Content, Nuxt Studio, Tailwind CSS 4.

## Setup

```bash
pnpm install
```

## Editing content

```bash
pnpm dev
```

The site runs on `http://localhost:3000`. Studio is used locally and edits the files in `content/`. Remember to commit your changes.

- `content/pages/`: one Markdown file per page, the numeric prefix sets the menu order
- `app/components/content/`: blocks available in pages

## Deployment (static Apache)

```bash
pnpm generate
```

Then upload the contents of `.output/public/` to the server root, preferably with rsync (over SSH, only changed files are transferred). Adjust the user, host and path:

```bash
rsync -avz .output/public/ user@example.com:/path/to/www/
```

Without rsync access, use SFTP, or FTP as a last resort (unencrypted), and include hidden files (`.htaccess`).

Studio is not available in production: it requires an SSR server.
