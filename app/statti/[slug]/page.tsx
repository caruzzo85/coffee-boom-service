import Link from 'next/link'
import Image from 'next/image'
import {notFound} from 'next/navigation'
import {indexUrl, site, posts} from '../posts'
import styles from '../journal.module.css'

type Props = {params: Promise<{slug: string}>}
export const dynamicParams = false
export function generateStaticParams() {
  return posts().map(({slug}) => ({slug}))
}
function article(slug: string) {
  return posts().find(p => p.slug === slug) ?? notFound()
}
export async function generateMetadata({params}: Props) {
  const p = article((await params).slug)
  return {
    title: (p.seoTitle || p.title + ' — історії про каву') + ' | Coffee-Boom Сервіс',
    description: p.description,
    alternates: {canonical: p.url},
    openGraph: {type: 'article', title: p.title, description: p.description,
      url: p.url, locale: 'uk_UA', publishedTime: p.date}
  }
}
export default async function Article({params}: Props) {
  const p = article((await params).slug)
  const related = posts().filter(item =>
    item.slug !== p.slug && (item.slug === p.related || item.related === p.slug)
  )
  const schema = {
    '@context':'https://schema.org',
    '@graph': [
      {'@type':'Article', headline:p.title, description:p.description, inLanguage:'uk',
        datePublished:p.date, mainEntityOfPage:p.url, articleSection:p.category,
        author:{'@type':'Organization', name:'Coffee-Boom Сервіс', url:site}},
      {'@type':'BreadcrumbList', itemListElement:
        [['Головна',site+'/'], ['Статті',indexUrl], [p.title,p.url]].map(([name,item],i) =>
          ({'@type':'ListItem', name, item, position:i+1}))}
    ]
  }
  return <main className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} />
    <nav aria-label="Навігаційний шлях">
      <Link href="/">Головна</Link> / <Link href="/statti">Статті</Link> / {p.title}
    </nav>
    <article className={styles.story}>
      <header className={styles.hero}>
        <div>
          <div className={styles.meta}>{p.category} · <time dateTime={p.date}>{p.label}</time></div>
          <h1>{p.title}</h1>
          <p>{p.subtitle}</p>
        </div>
        <Image src={p.cover} width={720} height={480} alt="" priority />
      </header>
      <div className={styles.body}>
        {p.blocks.map((block, i) => {
          if (block.startsWith('## ')) return <h2 key={i}>{block.slice(3)}</h2>
          if (block.startsWith('> ')) return <p className={styles.closing} key={i}>{block.slice(2)}</p>
          if (block.startsWith('- ')) return <ul key={i} className={styles.tips}>
            {block.split(/\r?\n- /).map((line, j) => {
              const text = j === 0 ? line.slice(2) : line
              const end = text.indexOf('**', 2)
              return <li key={j}>{text.startsWith('**') && end > 2
                ? <><strong>{text.slice(2, end)}</strong>{text.slice(end + 2)}</>
                : text}</li>
            })}
          </ul>
          return <p key={i}>{block}</p>
        })}
        {p.sources.length > 0 && <aside>
          <h2>Джерела</h2>
          <ul>{p.sources.map(s => <li key={s.url}><a href={s.url}>{s.title}</a></li>)}</ul>
        </aside>}
        {related.length > 0 && <p>Читайте також{related.map(item =>
          <span key={item.slug}> · <Link href={'/statti/' + item.slug}>{item.title}</Link></span>
        )}</p>}
        <Link href="/statti">← Усі статті</Link>
      </div>
    </article>
  </main>
}
