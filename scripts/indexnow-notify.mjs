import { execSync } from 'node:child_process'
import path from 'node:path'

const SITE_URL = 'https://www.lumoracode.kr'
const SITE_HOST = 'www.lumoracode.kr'
const CONTENT_PREFIX = 'content/blog/'

function parseFrontmatter(source, filePath) {
  if (!source) return null
  const normalized = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trim()
  if (!normalized.startsWith('---\n')) return null
  const endIdx = normalized.indexOf('\n---\n', 4)
  if (endIdx === -1) return null
  const meta = {}
  for (const line of normalized.slice(4, endIdx).split('\n')) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const k = line.slice(0, idx).trim()
    const v = line.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '')
    meta[k] = v
  }
  const status = String(meta.status || 'published').toLowerCase()
  const seoIndexable =
    String(meta.seoIndexable || '').toLowerCase() === 'false' ||
    String(meta.noindex || '').toLowerCase() === 'true'
      ? false
      : true
  return {
    slug: meta.slug || path.basename(filePath, '.md'),
    isPublic: status === 'published' && seoIndexable,
  }
}

function readGitFile(ref, filePath) {
  try {
    return execSync(`git show "${ref}:${filePath}"`, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    })
  } catch {
    return null
  }
}

function collectChangedPublicUrls(baseRef, headRef) {
  let diffOutput = ''
  try {
    diffOutput = execSync(
      `git diff --name-status "${baseRef}" "${headRef}" -- "${CONTENT_PREFIX}"`,
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
    )
  } catch {
    return []
  }

  const urls = new Set()
  for (const line of diffOutput.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed) continue
    const [statusCode, filePath] = trimmed.split(/\s+/)
    if (!filePath || !filePath.endsWith('.md') || filePath.endsWith('README.md')) continue

    const prev = statusCode === 'A' ? null : parseFrontmatter(readGitFile(baseRef, filePath), filePath)
    const curr = statusCode === 'D' ? null : parseFrontmatter(readGitFile(headRef, filePath), filePath)

    const wasPublic = Boolean(prev?.isPublic && prev?.slug)
    const isNowPublic = Boolean(curr?.isPublic && curr?.slug)

    if (isNowPublic) {
      urls.add(`${SITE_URL}/blog/${encodeURIComponent(curr.slug)}`)
    }
    if (wasPublic && (!isNowPublic || prev.slug !== curr?.slug)) {
      urls.add(`${SITE_URL}/blog/${encodeURIComponent(prev.slug)}`)
    }
  }
  return Array.from(urls)
}

async function main() {
  const baseRef = process.env.BASE_REF || 'HEAD~1'
  const headRef = process.env.HEAD_REF || 'HEAD'
  const urls = collectChangedPublicUrls(baseRef, headRef)

  if (urls.length === 0) {
    console.log('[IndexNow][Lumora] 변경된 공개 블로그 URL 없음. 통지 생략.')
    return
  }

  const enabled = process.env.INDEXNOW_ENABLED === 'true'
  const key = String(process.env.INDEXNOW_KEY || '').trim()
  const dryRun = process.argv.includes('--dry-run') || !enabled

  if (dryRun) {
    console.log(
      JSON.stringify(
        {
          mode: 'dry-run',
          enabled,
          host: SITE_HOST,
          urlCount: urls.length,
          urlList: urls,
        },
        null,
        2,
      ),
    )
    return
  }

  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    console.error('[IndexNow][Lumora] 유효한 INDEXNOW_KEY가 설정되지 않았습니다.')
    process.exitCode = 1
    return
  }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: SITE_HOST,
      key,
      keyLocation: `${SITE_URL}/indexnow-key.txt`,
      urlList: urls,
    }),
  })
  console.log(`[IndexNow][Lumora] HTTP ${res.status} (${urls.length} URLs)`)
}

main().catch((err) => {
  console.error('[IndexNow][Lumora] Error:', err)
})
