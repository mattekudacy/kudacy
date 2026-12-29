---
title: Locking Down My Blog‑Agent API – Simple Auth & Rate Limiting
date: 2026-12-29
description: A quick look at how I secure the upload and other agent‑only endpoints on my portfolio site with a tiny, timing‑safe auth helper, per‑IP throttling, and strict file‑type validation.
tags: [nextjs, api, security, devops]
slug: lock-down-blog-agent-api
---

## Why I needed to lock the agent endpoints

My portfolio site doubles as a tiny CMS – I can upload images for my blog posts via the `/api/upload` route. Since the route writes directly to my GitHub repo, it’s a **high‑value target**. Without any protection, anyone could flood the repo with files or even replace existing assets. The solution had to be:

1. **Simple to deploy** – no extra services or DB.
2. **Hard to brute‑force** – timing‑safe secret comparison.
3. **Rate‑limited** – to stop credential‑guessing attacks on a server‑less platform where memory isn’t shared.

## The `checkAgentAuth` helper (`src/lib/agent‑auth.ts`)

```ts
import { timingSafeEqual } from 'crypto'

// 15‑minute window, max 10 failed attempts per IP
const WINDOW_MS = 15 * 60 * 1000
const MAX_FAILS = 10
const fails = new Map<string, { count: number; reset: number }>()

function clientIp(req: Request): string {
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a)
  const bb = Buffer.from(b)
  if (ab.length !== bb.length) {
    timingSafeEqual(ab, ab)
    return false
  }
  return timingSafeEqual(ab, bb)
}

/** Returns an error Response if the request is not authorized, otherwise null. */
export function checkAgentAuth(req: Request): Response | null {
  const expected = process.env.AGENT_PASSWORD
  if (!expected) return new Response('Agent disabled', { status: 503 })

  const ip = clientIp(req)
  const now = Date.now()
  const entry = fails.get(ip)
  if (entry && entry.reset > now && entry.count >= MAX_FAILS) {
    return new Response('Too many attempts', { status: 429 })
  }

  const secret = req.headers.get('x-secret') ?? ''
  if (!safeEqual(secret, expected)) {
    const e = entry && entry.reset > now ? entry : { count: 0, reset: now + WINDOW_MS }
    e.count++
    fails.set(ip, e)
    return new Response('Unauthorized', { status: 401 })
  }
  fails.delete(ip)
  return null
}
```

- **Env‑based password** (`AGENT_PASSWORD`) keeps the secret out of source control.
- **`x-secret` header** is the only thing the client needs to send – no cookies or OAuth flow.
- **Timing‑safe compare** (`crypto.timingSafeEqual`) prevents side‑channel attacks.
- **In‑memory rate limiting** works fine for Vercel/Netlify server‑less functions because each instance gets its own map; you can swap it for KV/Upstash if you need a global limit.

## Wiring the check into the upload route (`src/app/api/upload/route.ts`)

```ts
import { checkAgentAuth } from '@/lib/agent-auth'

export async function POST(req: Request) {
  const denied = checkAgentAuth(req)
  if (denied) return denied

  // …rest of the upload logic (file validation, GitHub commit, etc.)
}
```

The first line does the heavy lifting – if the secret is missing, wrong, or the IP has been throttled, we return the appropriate `Response` (401, 429, or 503). The rest of the handler stays clean and focused on validation and the GitHub upload.

## Strict file‑type validation in the upload handler

Before the image hits GitHub, the route whitelists a **small, known set of MIME types** and caps the size at 5 MiB:

```ts
const ALLOWED: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
}
const MAX_BYTES = 5 * 1024 * 1024

const ext = ALLOWED[file.type]
if (!ext) {
  return Response.json({ error: 'Only JPEG, PNG, WebP or GIF images are allowed' }, { status: 400 })
}
if (file.size > MAX_BYTES) {
  return Response.json({ error: 'Image must be 5 MB or smaller' }, { status: 400 })
}
```

By rejecting unknown MIME types **up‑front**, we avoid storing malicious binaries or SVGs that could execute scripts. The size guard keeps the repo from ballooning and protects the GitHub API from large payloads.

## What I learned while building it

- **Never trust the client:** Even though the header is simple, the server validates it **every request**.
- **Rate limiting matters:** Without the `fails` map a brute‑force attacker could try thousands of passwords per second. The 15‑minute window and 10‑attempt cap are enough to deter casual probing.
- **Keep secrets out of the repo:** By reading `process.env.AGENT_PASSWORD` we avoid hard‑coding anything that could be leaked via a public push.
- **Graceful degradation:** When the env var isn’t set we return a 503 so the API clearly signals that the agent feature is disabled (useful for local dev).
- **File‑type whitelisting is cheap and effective** – a tiny lookup table stops a whole class of upload attacks.

## TL;DR

1. Store a secret in `AGENT_PASSWORD`.
2. Require callers to send it in `x-secret`.
3. Verify with a timing‑safe compare.
4. Rate‑limit per IP with a simple in‑memory map.
5. Plug `checkAgentAuth` at the top of any agent‑only route (e.g., the upload endpoint).
6. Whitelist image MIME types and enforce a size limit before committing to GitHub.

That’s all it takes to turn a public‑facing serverless function into a **private, rate‑limited API** that only you (or a trusted CI job) can use.

---
