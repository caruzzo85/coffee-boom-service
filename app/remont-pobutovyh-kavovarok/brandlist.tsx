import prisma from '../db'
import Image from 'next/image'
import Link from 'next/link'

export default async function BrandList({ currentSlug }: { currentSlug?: string }) {
  const brands = await prisma.repairdevice.findMany({ skip: 1 })

  return (
    <nav aria-label="Ремонт кавоварок за брендом">
      <ul className="flex flex-wrap items-center justify-center text-gray-900 dark:text-white">
        {brands.map(({ id, slug, title }) => {
          if (!slug) return null
          const logo = (
            <Image src={`/images/brands/${slug}.svg`} alt={title || slug} width={100} height={100} />
          )
          return (
            <li key={id} className="px-4 md:px-6">
              {slug === currentSlug
                ? <span aria-current="page">{logo}</span>
                : <Link href={`/remont-pobutovyh-kavovarok/${encodeURIComponent(slug)}`}>{logo}</Link>}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
