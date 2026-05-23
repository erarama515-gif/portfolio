'use client'
import { useEffect, useState } from 'react'

export function ScrollProgress() {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      setWidth((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className="fixed top-0 left-0 h-[1.5px] z-[9997]"
      style={{
        width: `${width}%`,
        background: 'linear-gradient(90deg, #6366f1, #06b6d4)',
        transition: 'width .08s linear',
      }}
    />
  )
}
