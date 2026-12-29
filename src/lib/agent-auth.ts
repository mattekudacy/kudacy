import { timingSafeEqual } from 'crypto'

// Best-effort, per-instance rate limit. Serverless instances don't share memory,
// so for a hard limit back this with Vercel KV / Upstash.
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

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export function isValidSlug(slug: unknown): slug is string {
  return typeof slug === 'string' && slug.length <= 100 && SLUG_RE.test(slug)
}
