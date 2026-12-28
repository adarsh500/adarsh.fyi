# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev      # Dev server on port 4000 (Turbo enabled)
pnpm build    # Production build
pnpm start    # Start production server
pnpm lint     # ESLint + Prettier check (zero warnings allowed)
pnpm lint:fix # Auto-fix lint issues and format
```

- There is no test suite.
- `next build` ignores type errors (`typescript.ignoreBuildErrors`), so run `tsc` yourself. It has existing errors in `pages/api/` and `components/CustomLink`.

## Claude Code Automation

Project hooks are configured in `.claude/settings.json`:

- Each file edited with Edit or Write is auto-fixed with ESLint and formatted with Prettier. Remaining errors are reported back.
- Every new PR must be reviewed by a separate subagent using the `code-review:code-review` skill, never in the main conversation. A hook on `gh pr create` prompts for this; do the same if you open a PR another way.

## Pull Requests

Don't write a PR summary or description. Create PRs with a clear title and an empty body (`gh pr create --title "..." --body ""`).

## Environment Variables

Create `.env.local` with:

```
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

The Upstash variables back blog view counts and aren't needed in development, where the views API always returns 0.

## Architecture

**Next.js 14 App Router** personal portfolio/blog, using React Server Components by default. The root layout (`app/layout.tsx`) puts every page in a 760px container on desktop and sets `revalidate = 0`, so pages render dynamically unless they opt out, as blog posts do with `dynamic = "force-static"`.

Portfolio content is static data: projects, work experience and the `/more` cards in `components/Content/`, and the `/more/uses` lists in `constants/uses.ts`.

### Blog

To add a post, create `posts/<slug>.mdx` with `title`, `date` and `description` frontmatter. Contentlayer (`contentlayer.config.ts`) derives `slug`, `url` and `readingTime`, and generates `.contentlayer/generated/` during `pnpm dev` or `pnpm build`; don't edit that output. Pages import posts from `contentlayer/generated`.

- **MDX components:** a custom component must be added to `mdxComponents` in `app/blog/[slug]/page.tsx` before posts can use it. The root `mdx-components.tsx` is not used by Contentlayer and has no effect on posts.
- **Headings:** the page title is the `h1`, so `mdxComponents` moves headings in a post down one level (`#` renders as `h2`).
- **Table of contents:** `components/TableOfContents` builds itself in the browser from the rendered headings, so it depends on the heading ids from `rehype-slug` and that level shift.
- **Styling:** posts are styled by `app/blog/blog.module.scss`, not Tailwind typography classes.
- **View counts:** `ViewCounter` calls `app/api/views/[slug]/route.ts`, which stores counts in Redis under `blog:views:<slug>`. Post pages increment (POST); the blog list only reads (GET). Renaming a post's file resets its count.

`content/snippets/` is outside Contentlayer's `posts/` directory and isn't rendered; `/more/snippets` is an empty placeholder.

### Styling

Tailwind CSS plus SCSS (`styles/globals.scss`, `styles/mixins.scss`, and per-component modules). The site is always dark.

- **Breakpoints replace Tailwind's defaults**, so `sm:`, `md:` and `lg:` don't exist. Use `mobile:` (max-width 1024px) and `desktop:` (min-width 1024px).
- `dark-primary` and `dark-secondary` are _text_ colors for the dark theme (white and light gray), not backgrounds.
- Tailwind runs with `important: true`, so utilities override SCSS module rules.
- **Staggered entrance:** direct children of a `slide-enter-content` element animate in sequence. Delays are defined per `nth-child` in `globals.scss`. `components/PageLayout` applies this along with the standard page title and spacing.

Path aliases (`@components/*`, `@icons/*` → `assets/icons/*`, etc.) are defined in `tsconfig.json`.
