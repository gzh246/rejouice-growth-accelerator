import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const serverDir = resolve(root, 'dist/server')
const metadataDir = resolve(root, 'dist/.openai')

await mkdir(serverDir, { recursive: true })
await mkdir(metadataDir, { recursive: true })
await Promise.all([
  rm(resolve(root, 'dist/client/assets/videos/reel-full.hosted.mp4'), { force: true }),
  rm(resolve(root, 'dist/client/assets/videos/reel-full.optimized.mp4'), { force: true }),
])

const worker = `const knownRoutes = new Set(['/', '/work', '/about', '/services', '/contact', '/legal'])

const worker = {
  async fetch(request, env) {
    const assetResponse = await env.ASSETS.fetch(request)
    if (assetResponse.status !== 404) return assetResponse

    const url = new URL(request.url)
    const path = url.pathname.replace(/\\/+$/, '') || '/'
    const acceptsHtml = (request.headers.get('accept') || '').includes('text/html')
    const isPage = acceptsHtml && !path.split('/').at(-1).includes('.')
    if (!isPage) return assetResponse

    const indexRequest = new Request(new URL('/index.html', request.url), request)
    const indexResponse = await env.ASSETS.fetch(indexRequest)
    const isKnown = knownRoutes.has(path) || path.startsWith('/work/')
    return new Response(indexResponse.body, {
      status: isKnown ? 200 : 404,
      headers: indexResponse.headers,
    })
  },
}

export default worker
`

await writeFile(resolve(serverDir, 'index.js'), worker, 'utf8')
await copyFile(resolve(root, '.openai/hosting.json'), resolve(metadataDir, 'hosting.json'))

const hosting = JSON.parse(await readFile(resolve(root, '.openai/hosting.json'), 'utf8'))
if (hosting.d1 !== null || hosting.r2 !== null) {
  throw new Error('This static site does not use D1 or R2 bindings.')
}
