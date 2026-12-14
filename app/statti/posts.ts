import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

export const site = 'https://service.coffee-boom.com.ua'
export const indexUrl = site + '/statti'
type Source = {title: string, url: string}

export function posts() {
  const dir = path.join(process.cwd(), 'app/statti/_posts')
  return fs.readdirSync(dir).filter(name => name.endsWith('.md')).map(name => {
    const slug = name.slice(0, -3)
    const {data, content} = matter(fs.readFileSync(path.join(dir, name), 'utf8'))
    const {title, subtitle, category, description, date, sources = [], cover = "coffee-journal", related} = data
    if (!/^[a-z0-9-]+$/.test(cover) ||
        !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ||
        ![title, subtitle, category, description, date].every(v => typeof v === 'string' && v.trim()) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) || !content.trim() ||
        !Array.isArray(sources) || !sources.every(s => s.title && /^https:\/\//.test(s.url))) {
      throw new Error('Перевірте оформлення статті ' + name)
    }
    const blocks = content.trim().split(/\r?\n\s*\r?\n/)
    const label = new Date(date).toLocaleDateString('uk-UA', {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
    })
    return {slug, seoTitle: data.seoTitle, cover: "/images/" + cover + ".svg", related, title, subtitle, category, description, date, label, blocks,
      url: indexUrl + '/' + slug, sources: sources as Source[]}
  }).sort((a,b) => b.date.localeCompare(a.date))
}
