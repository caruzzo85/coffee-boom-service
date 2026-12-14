import Link from 'next/link'
import Image from 'next/image'
import {posts, indexUrl} from './posts'
import styles from './journal.module.css'

export const metadata = {
  title: 'Статті про каву та кавомашини | Coffee-Boom Сервіс',
  description: 'Читайте українською про історію кави, способи заварювання та кавове обладнання.',
  alternates: {canonical: indexUrl},
}

export default function Articles() {
  return <main className={styles.page}>
    <nav aria-label="Навігаційний шлях"><Link href="/">Головна</Link> / Статті</nav>
    <h1>Статті про каву</h1>
    {posts().map((p,i) => <Link className={styles.card} key={p.slug} href={'/statti/' + p.slug}>
      <Image src={p.cover} width={720} height={480} alt="" priority={i===0} />
      <div>
        <div className={styles.meta}>{p.category} · <time dateTime={p.date}>{p.label}</time></div>
        <h2>{p.title}</h2>
        <p>{p.subtitle}</p>
        <span>Читати статтю →</span>
      </div>
    </Link>)}
  </main>
}
