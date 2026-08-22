# Pedramcode Portfolio

A static portfolio and blog built with SvelteKit and deployed to GitHub Pages.

---

## Adding a New Blog Post

### Quick start (recommended)

Scaffold a new post with the npm script:

```bash
npm run new:post -- your-post-slug
```

This creates `src/content/posts/YYYY-MM-DD-your-post-slug.md` with frontmatter and a starter body. The slug becomes the URL: `/blog/your-post-slug`.

#### Options

```bash
npm run new:post -- <slug> [options]
```

| Option | Description |
|--------|-------------|
| `--title "My Title"` | Post title (default: derived from slug) |
| `--date YYYY-MM-DD` | Publication date (default: today) |
| `--excerpt "Summary"` | SEO excerpt (default: placeholder text) |
| `--tags a,b,c` | Comma-separated tags |
| `--draft` | Exclude from build until you set `draft: false` |
| `--help` | Show usage |

#### Examples

```bash
# Basic post (uses today's date)
npm run new:post -- my-new-post

# With title and tags
npm run new:post -- building-with-sveltekit --title "Building with SvelteKit" --tags svelte,tutorial

# Draft post for work in progress
npm run new:post -- api-design-notes --tags backend,architecture --draft

# Specific date
npm run new:post -- release-notes --date 2026-09-01 --title "September Release Notes"
```

After scaffolding:

```bash
npm run dev
# Open http://localhost:5173/blog/your-post-slug
```

---

### Manual setup

If you prefer to create the file yourself, follow the steps below.

#### 1. Create the Markdown file

Add a new file in:

```
src/content/posts/
```

**File naming convention:**

```
YYYY-MM-DD-your-post-slug.md
```

| Part | Rule | Example |
|------|------|---------|
| Date | Must match the `date` in frontmatter (`YYYY-MM-DD`) | `2026-08-22` |
| Slug | Lowercase, hyphen-separated, describes the post | `welcome-to-the-blog` |

**Example filename:**

```
src/content/posts/2026-08-22-welcome-to-the-blog.md
```

This becomes the live URL:

```
https://pedramcode.github.io/blog/welcome-to-the-blog
```

The date prefix is used for sorting. The slug (everything after the date) becomes the URL path.

---

#### 2. Add frontmatter

Every post must start with YAML frontmatter between `---` delimiters:

```yaml
---
title: "Your Post Title"
date: "2026-08-22"
excerpt: "A compelling summary for SEO and previews (150–160 characters ideal)."
tags: ["tech", "tutorial", "svelte"]
author: "Pedram Dehghanpour"
draft: false
---
```

#### Required fields

| Field | Description |
|-------|-------------|
| `title` | Post title shown on the page, blog index, and in browser tabs |
| `date` | Publication date in `YYYY-MM-DD` format. Used for sorting (newest first) |
| `excerpt` | Short summary for SEO meta tags, Open Graph, RSS, and post cards on `/blog` |

#### Optional fields

| Field | Description |
|-------|-------------|
| `coverImage` | Path to a cover image, e.g. `"/images/posts/my-cover.jpg"`. Place the file in `static/images/posts/` |
| `tags` | Array of strings for filtering, related posts, and the Topics sidebar |
| `author` | Defaults to `"Pedram Dehghanpour"` if omitted |
| `readingTime` | Minutes to read. Calculated automatically from word count if omitted (~200 wpm) |
| `draft` | Set to `true` to exclude the post from the build. Defaults to `false` |

#### Full frontmatter example

```yaml
---
title: "Building Static Sites with SvelteKit"
date: "2026-08-15"
excerpt: "How to build a fast, SEO-friendly static portfolio with SvelteKit, adapter-static, and prerendering."
coverImage: "/images/posts/sveltekit-cover.jpg"
tags: ["svelte", "tutorial", "static"]
author: "Pedram Dehghanpour"
readingTime: 5
draft: false
---
```

---

#### 3. Write the post body

After the closing `---`, write standard Markdown. Supported features:

- Headings (`##`, `###`) — `h2` and `h3` appear in the table of contents on the post page
- **Bold**, *italic*, links
- Ordered and unordered lists
- Blockquotes
- Fenced code blocks with syntax highlighting (TypeScript, JavaScript, Svelte, Bash, YAML, JSON, HTML, CSS, and more)
- Horizontal rules (`---`)
- Images

#### Minimal post template

```markdown
---
title: "My New Post"
date: "2026-08-22"
excerpt: "A short summary that appears in search results and on the blog index page."
tags: ["engineering"]
draft: false
---

Intro paragraph that hooks the reader.

## First section

Your content here.

### Subsection

More detail.

## Second section

```typescript
const greeting = 'Hello, world';
console.log(greeting);
```

## Conclusion

Wrap up the post.
```

#### Cover images

1. Save the image to `static/images/posts/` (create the folder if needed)
2. Reference it in frontmatter:

```yaml
coverImage: "/images/posts/my-cover.jpg"
```

Paths starting with `/` are served from the `static/` folder. Images use lazy loading with a blur-up placeholder.

#### Draft posts

To work on a post without publishing it:

```yaml
draft: true
```

Draft posts are excluded from:

- The blog index (`/blog`)
- Individual post routes
- RSS feed (`/feed.xml`)
- Sitemap (`/sitemap.xml`)

Set `draft: false` (or remove the field) when ready to publish.

---

#### 4. Preview locally

Install dependencies (first time only):

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Open the post at:

```
http://localhost:5173/blog/your-post-slug
```

The blog index is at `http://localhost:5173/blog`.

#### Production build preview

```bash
npm run build
npm run preview
```

---

#### 5. Deploy

Push to the `main` branch. GitHub Actions builds and deploys the site to GitHub Pages automatically.

After deploy, the post is available at:

```
https://pedramcode.github.io/blog/your-post-slug
```

---

## What Happens Automatically

When you add a post and deploy, the build:

| Feature | Behavior |
|---------|----------|
| **Blog index** | Post appears on `/blog`, newest first |
| **Pagination** | With more than 10 posts, page 2+ is at `/blog/page/2`, `/blog/page/3`, etc. |
| **SEO** | Meta title, description, Open Graph, Twitter cards, canonical URL |
| **JSON-LD** | `BlogPosting` structured data |
| **RSS** | Included in `/feed.xml` |
| **Sitemap** | Included in `/sitemap.xml` |
| **Related posts** | 3 related posts shown by shared tags (fallback: recency) |
| **Prev / Next** | Chronological navigation between posts |
| **Reading time** | Calculated from word count unless you set `readingTime` |
| **Table of contents** | Built from `h2` and `h3` headings |

---

## Pagination

- **Page 1:** `/blog` — shows the 10 newest posts
- **Page 2+:** `/blog/page/2`, `/blog/page/3`, … — 10 posts per page
- Pagination appears only when there are more posts than the page size
- Page size is configured in `src/lib/blog/constants.ts`:

```typescript
export const POSTS_PER_PAGE = 10;
```

---

## Checklist for a New Post

- [ ] Run `npm run new:post -- your-slug` (or create the file manually)
- [ ] Filename date matches frontmatter `date`
- [ ] `title`, `date`, and `excerpt` are filled in
- [ ] `draft` is `false` (or omitted) when ready to publish
- [ ] Post body written in Markdown below the frontmatter
- [ ] Cover image added to `static/images/posts/` (if using `coverImage`)
- [ ] Previewed locally with `npm run dev`
- [ ] Committed and pushed to `main`

---

## Project Structure (Blog)

```
src/
├── content/posts/          # Markdown post files
├── lib/
│   ├── blog/               # Post loading, pagination, SEO helpers
│   └── components/blog/    # Blog UI components
└── routes/
    ├── blog/
    │   ├── +page.svelte    # Blog index (page 1)
    │   ├── [slug]/         # Individual post pages
    │   └── page/[page]/    # Paginated index (page 2+)
    ├── feed.xml/           # RSS feed
    └── sitemap.xml/        # Sitemap
scripts/
└── new-post.js             # Scaffold new blog posts
static/
└── images/posts/           # Cover images (optional)
```

---

## Development Commands

```bash
npm run dev       # Start local dev server
npm run build     # Production build
npm run preview   # Preview production build
npm run new:post  # Scaffold a new blog post (see --help)
npm run check     # TypeScript / Svelte checks
npm run lint      # Prettier lint
npm run format    # Format with Prettier
```
