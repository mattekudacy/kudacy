import { checkAgentAuth, isValidSlug } from '@/lib/agent-auth'
import { Octokit } from '@octokit/rest'

const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN })

const OWNER = 'mattekudacy'
const REPO = 'kudacy'
const BRANCH = 'main'

export async function POST(req: Request) {
  const denied = checkAgentAuth(req)
  if (denied) return denied

  const { content, slug } = await req.json()
  if (!content || !slug) {
    return Response.json({ error: 'content and slug are required' }, { status: 400 })
  }
  if (!isValidSlug(slug)) {
    return Response.json({ error: 'Invalid slug (use lowercase letters, numbers and hyphens)' }, { status: 400 })
  }

  const path = `src/data/posts/${slug}.md`

  let sha: string | undefined
  try {
    const { data } = await octokit.repos.getContent({ owner: OWNER, repo: REPO, path, ref: BRANCH })
    if (!Array.isArray(data) && data.type === 'file') {
      sha = data.sha
    }
  } catch {
    // file doesn't exist yet — sha stays undefined
  }

  await octokit.repos.createOrUpdateFileContents({
    owner: OWNER,
    repo: REPO,
    path,
    message: `blog: add ${slug}`,
    content: Buffer.from(content).toString('base64'),
    branch: BRANCH,
    ...(sha ? { sha } : {}),
  })

  const url = `https://github.com/${OWNER}/${REPO}/blob/${BRANCH}/${path}`
  return Response.json({ success: true, url })
}

export async function DELETE(req: Request) {
  const denied = checkAgentAuth(req)
  if (denied) return denied

  const { slug } = await req.json()
  if (!slug) {
    return Response.json({ error: 'slug is required' }, { status: 400 })
  }
  if (!isValidSlug(slug)) {
    return Response.json({ error: 'Invalid slug' }, { status: 400 })
  }

  const path = `src/data/posts/${slug}.md`

  let sha: string | undefined
  try {
    const { data } = await octokit.repos.getContent({ owner: OWNER, repo: REPO, path, ref: BRANCH })
    if (!Array.isArray(data) && data.type === 'file') {
      sha = data.sha
    }
  } catch {
    return Response.json({ error: 'Post not found' }, { status: 404 })
  }

  await octokit.repos.deleteFile({
    owner: OWNER,
    repo: REPO,
    path,
    message: `blog: delete ${slug}`,
    sha: sha!,
    branch: BRANCH,
  })

  return Response.json({ success: true })
}
