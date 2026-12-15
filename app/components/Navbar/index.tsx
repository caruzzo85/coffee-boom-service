'use client'

import { useEffect } from 'react'
import Navbar from './Navbar'

export default function NavbarContainer() {
  useEffect(() => {
    const update = () => {
      const state = window.scrollY > 0 ? '1' : '0'
      if (document.documentElement.dataset.scroll !== state) {
        document.documentElement.dataset.scroll = state
      }
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  // Reserve the same space when the navigation switches to fixed positioning.
  return <div className="h-[72px] sm:h-[104px] md:h-[112px]"><Navbar /></div>
}
