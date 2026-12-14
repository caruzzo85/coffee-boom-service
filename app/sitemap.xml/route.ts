import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { posts, indexUrl } from '../statti/posts'

export const dynamic = 'force-static'

export function GET() {
  const base = readFileSync(join(process.cwd(), 'app/_base-sitemap.xml'), 'utf8')
  const entries = [indexUrl, ...posts().map(p => p.url)]
    .map(url => '<url><loc>' + url + '</loc></url>').join('\n')
  return new Response(base.replace('</urlset>', entries + '\n</urlset>'), {
    headers: {'Content-Type':'application/xml; charset=utf-8'}
  })
}
