import { checkAgentAuth } from '@/lib/agent-auth'
import { Octokit } from '@octokit/rest'

const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN })

const OWNER = 'mattekudacy'
const REPO = 'kudacy'
const BRANCH = 'main'

export async function POST(req: Request) {
  const denied = checkAgentAuth(req)
  if (denied) return denied

  const formData = await req.formData()
  const file = formData.get('file') as File | null
  if (!file) {
    return Response.json({ error: 'No file provided' }, { status: 400 })
  }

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
    return Response.json({ error: 'Image must be 5 MB or smaller' }, { status: 400 })
  }
  const safeName =
    file.name
      .replace(/\.[^.]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 50) || 'image'
  const suffix = crypto.randomUUID().slice(0, 8)
  const filename = `${safeName}-${suffix}.${ext}`
  const path = `public/images/blog/${filename}`

  const arrayBuffer = await file.arrayBuffer()
  const base64 = Buffer.from(arrayBuffer).toString('base64')

  await octokit.repos.createOrUpdateFileContents({
    owner: OWNER,
    repo: REPO,
    path,
    message: `blog: upload image ${filename}`,
    content: base64,
    branch: BRANCH,
  })

  return Response.json({ url: `/images/blog/${filename}` })
}
