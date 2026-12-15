'use client'

import { useEffect, useRef, useState } from 'react'
import Slide from './slide'
import styles from './banner.module.css'

const slides = [
  {
    title: 'Встановлення кавових автоматів',
    imageSrc: '/images/banner/slide_1.webp',
    height: 539,
    link: '/vstanovlennia-vendyngovyh-avtomativ',
  },
  {
    title: 'Ремонт побутових кавоварок',
    imageSrc: '/images/banner/slide_2.webp',
    height: 539,
    link: '/remont-pobutovyh-kavovarok',
  },
  {
    title: 'Встановлення професійних кавомашин',
    imageSrc: '/images/banner/slide_3.webp',
    height: 600,
    link: '/vstanovlennia-avtomatychnyh-kavovarok',
  },
]

export default function Banner() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hover, setHover] = useState(false)
  const [focused, setFocused] = useState(false)
  const start = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (paused || hover || focused) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const timer = window.setInterval(() => {
      if (!motion.matches && !document.hidden && !start.current) {
        setActive(i => (i + 1) % slides.length)
      }
    }, 3000)
    return () => window.clearInterval(timer)
  }, [paused, hover, focused])

  function select(index: number) {
    setActive((index + slides.length) % slides.length)
    setPaused(true)
  }

  return (
    <section aria-label="Послуги Coffee-Boom" aria-roledescription="карусель"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={() => setFocused(true)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
      }}>
      <div className={styles.stage}
        onTouchStart={event => {
          const point = event.touches[0]
          start.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null
        }}
        onTouchCancel={() => { start.current = null }}
        onTouchEnd={event => {
          const from = start.current
          start.current = null
          if (!from) return
          const point = event.changedTouches[0]
          const dx = point.clientX - from.x
          if (Math.abs(dx) > Math.max(50, Math.abs(point.clientY - from.y))) {
            select(active + (dx < 0 ? 1 : -1))
          }
        }}>
        {slides.map((slide, i) => (
          <div key={slide.link} className={styles.slide}
            role="group" aria-label={`${i + 1} з ${slides.length}`}
            inert={active !== i} aria-hidden={active !== i}>
            <Slide {...slide} first={i === 0} active={active === i} />
          </div>
        ))}
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label="Попередній слайд" onClick={() => select(active - 1)}>‹</button>
        {slides.map((slide, i) => (
          <button type="button" className={styles.dot} key={slide.link}
            aria-label={slide.title} aria-pressed={i === active} onClick={() => select(i)} />
        ))}
        <button type="button" aria-label="Наступний слайд" onClick={() => select(active + 1)}>›</button>
        <button type="button" className={styles.pause}
          aria-label={paused ? 'Увімкнути автоматичну зміну слайдів' : 'Зупинити автоматичну зміну слайдів'}
          onClick={() => setPaused(value => !value)}>{paused ? '▶' : 'Ⅱ'}</button>
      </div>
    </section>
  )
}
