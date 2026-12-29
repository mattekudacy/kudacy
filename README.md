# Cyrus Mante — Portfolio

Personal portfolio and blog of Cyrus Mante, ML Engineer.

**Live:** https://mattekudacy.is-a.dev

## Tech stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS, Framer Motion; fonts are JetBrains Mono and Outfit via `next/font`
- **Blog:** Markdown files in `src/data/posts`, rendered with remark/rehype (raw HTML is sanitized)
- **Blog agent:** Vercel AI SDK v6 with Groq, plus Tavily web search and GitHub tools
- **Hosting:** Vercel

## Getting started

```bash
git clone https://github.com/mattekudacy/kudacy.git
cd kudacy
npm install
cp .env.example .env.local   # only needed for the blog agent
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (also runs ESLint and the type check) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Environment variables

Only the blog agent needs these; the rest of the site runs without them. Set them in `.env.local` locally and in **Vercel → Project Settings → Environment Variables** (Production and Preview) for deployments. GitHub repo secrets are not used.

| Variable | Required | Purpose |
|---|---|---|
| `AGENT_PASSWORD` | Yes | Password for `/blog-agent`. If unset, the agent API returns 503 |
| `GROQ_API_KEY` | Yes | Groq API key for the agent's model ([console.groq.com](https://console.groq.com/keys)) |
| `GROQ_MODEL` | No | Groq model with tool calling. Default `openai/gpt-oss-120b` |
| `GITHUB_TOKEN` | Yes | Fine-grained token with Contents read/write on this repo. Used to publish posts, upload images and read repo files |
| `TAVILY_API_KEY` | No | Enables the agent's web search |

## Project structure

```
src/
├── app/
│   ├── page.tsx              # Home page
│   ├── layout.tsx            # Root layout, metadata, structured data
│   ├── blog/                 # Blog index and post pages
│   ├── blog-agent/           # Password-protected writing assistant
│   ├── api/
│   │   ├── chat/             # Agent chat (Groq, streaming, tools)
│   │   ├── publish/          # Commit or delete a post via GitHub
│   │   ├── upload/           # Commit a blog image via GitHub
│   │   └── blog/             # Read posts (used by the agent UI)
│   ├── opengraph-image.tsx   # Generated social-share image
│   ├── sitemap.ts, robots.ts
│   └── globals.css
├── components/
│   ├── HeroSection.tsx       # Intro, experience, skills
│   ├── ProjectsSection.tsx   # Projects list
│   ├── BlogSection.tsx       # Latest posts
│   ├── ContactSection.tsx
│   ├── Footer.tsx
│   └── blog-agent/           # Chat, preview and password UI
├── lib/
│   ├── posts.ts              # Markdown loading and rendering
│   ├── agent-auth.ts         # Agent password check, rate limit, slug validation
│   └── agent-tools.ts        # Agent tools: web search, GitHub search/read, saveDraft
└── data/
    ├── posts/                # Blog posts (*.md)
    └── resume.md
public/images/                # Portrait and blog images (WebP)
```

## Writing blog posts

### By hand

Add `src/data/posts/<slug>.md`:

```markdown
---
title: "Post title"
date: "2026-01-31"
description: "One-sentence summary for the blog list and search results."
tags: ["Python", "AI"]
slug: "post-title"
---

Post body in Markdown. Images can use HTML for sizing:

<img src="/images/blog/photo.webp" width="600" alt="What the photo shows" style="display:block; margin:0 auto;" />
```

- The slug must be lowercase letters, numbers and hyphens, and match the file name.
- Quote the date.
- Give every image a real `alt` description.
- Convert photos to WebP at 1200px or less, e.g. `magick in.jpg -auto-orient -strip -resize '1200x1200>' -quality 80 out.webp`.

### With the blog agent

1. Open `/blog-agent` and enter `AGENT_PASSWORD`.
2. Describe the topic. The agent asks a few questions, can look things up on the web or in this repo, and writes a draft once you approve.
3. Review the draft in the preview panel and ask for changes.
4. **Publish** commits the post to `main`, and Vercel redeploys within a minute or two. Selecting a post and deleting it removes it the same way.

Image uploads accept JPEG, PNG, WebP and GIF up to 5 MB. Each file gets a random suffix, so uploads never overwrite existing images.

## Deployment

Vercel deploys `main` automatically and builds a preview for every pull request. `kudacy.vercel.app` redirects permanently to `mattekudacy.is-a.dev` (see `next.config.ts`), which also sets the security headers.
