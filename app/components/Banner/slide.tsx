import Image from 'next/image'
import Link from 'next/link'
import styles from './banner.module.css'

type SlideProps = {
  title: string
  imageSrc: string
  height: number
  link: string
  first: boolean
  active: boolean
}

export default function Slide({ title, imageSrc, height, link, first, active }: SlideProps) {
  return (
    <div className={styles.content}>
      <div className="text-center px-4 py-6">
        <p className="text-4xl sm:text-65xl font-bold text-darkpurple">{title}</p>
        <Link href={link} tabIndex={active ? 0 : -1} aria-label={`Подробиці — ${title}`}
          className="inline-block mt-7 text-sm md:text-xl font-semibold hover:shadow-xl bg-darkgreen text-white py-3 px-6 md:py-5 md:px-14 rounded-full hover:bg-[#105e10]">
          Подробиці
        </Link>
      </div>
      <div className={styles.picture}>
        <Image src={imageSrc} alt="" width={800} height={height}
          sizes="(min-width: 1600px) 800px, (min-width: 1150px) 50vw, (min-width: 800px) 800px, 100vw"
          loading={first ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : 'low'} />
      </div>
    </div>
  )
}
