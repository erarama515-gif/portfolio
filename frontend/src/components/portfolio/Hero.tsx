'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { NeuralCanvas } from './NeuralCanvas'
import type { HeroSection, Profile } from '@/types'
import { getImageUrl } from '@/lib/api'

interface HeroProps { hero: HeroSection; profile: Profile }

export function Hero({ hero, profile }: HeroProps) {
  const [typed, setTyped] = useState('')
  const words = hero.typing_words?.length ? hero.typing_words : ['Scale Infinitely', 'Think in Systems', 'Run Autonomously']
  const state = useRef({ wi: 0, ci: 0, del: false })

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      const s = state.current
      const w = words[s.wi]
      if (!s.del) {
        s.ci++
        setTyped(w.slice(0, s.ci))
        if (s.ci === w.length) { s.del = true; timer = setTimeout(tick, 1800); return }
      } else {
        s.ci--
        setTyped(w.slice(0, s.ci))
        if (s.ci === 0) { s.del = false; s.wi = (s.wi + 1) % words.length }
      }
      timer = setTimeout(tick, s.del ? 35 : 68)
    }
    timer = setTimeout(tick, 600)
    return () => clearTimeout(timer)
  }, []) // eslint-disable-line

  const cvUrl = getImageUrl(profile.cv_url)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-24 pb-12 text-center">
      {hero.bg_neural && <NeuralCanvas />}
      {hero.bg_grid && <div className="hero-grid" />}

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/3 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle,rgba(99,102,241,.1),transparent 65%)', animation: 'glowPulse 5s ease-in-out infinite' }} />
      <div className="absolute bottom-1/4 right-1/4 w-[360px] h-[360px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle,rgba(6,182,212,.07),transparent 65%)', animation: 'glowPulse 5s ease-in-out infinite 2.5s' }} />

      <div className="relative z-10 max-w-3xl mx-auto">
        {hero.show_status_badge && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}
            className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 rounded-full font-mono text-[.65rem]"
            style={{ background: 'rgba(16,185,129,.07)', border: '1px solid rgba(16,185,129,.2)', color: '#10b981' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-[pulse_2s_infinite]" />
            {hero.status_text || 'Available · Cairo, Egypt'}
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2, ease: [.22, 1, .36, 1] }}
          className="font-syne font-extrabold leading-[1.05] tracking-[-0.03em] mb-5"
          style={{ fontSize: 'clamp(2.6rem,5.5vw,5rem)' }}
        >
          {hero.headline}<br />
          That{' '}
          <span className="font-mono" style={{ color: '#06b6d4' }}>{typed}<span className="term-cursor" /></span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, ease: [.22, 1, .36, 1] }}
          className="text-[#8f96a8] text-[.95rem] leading-[1.75] font-light max-w-[520px] mx-auto mb-8"
        >
          {hero.subheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .5, ease: [.22, 1, .36, 1] }}
          className="flex items-center justify-center gap-3 flex-wrap"
        >
          <a href="#projects"
            className="text-white text-sm font-semibold px-7 py-3 rounded-full transition-all duration-300 hover:-translate-y-1"
            style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', boxShadow: '0 0 30px rgba(99,102,241,.28)' }}>
            {hero.cta_primary}
          </a>
          <a href="#contact"
            className="text-[#e2e2ef] text-sm font-medium px-7 py-3 rounded-full transition-all duration-300 hover:border-[#6366f1] hover:text-[#6366f1]"
            style={{ background: 'rgba(255,255,255,.03)', border: '1px solid rgba(99,102,241,.22)' }}>
            {hero.cta_secondary}
          </a>
          {hero.show_cv_btn && cvUrl && (
            <a href={cvUrl} download
              className="text-[#fbbf24] text-sm font-medium px-6 py-3 rounded-full transition-all duration-300 hover:-translate-y-1"
              style={{ background: 'rgba(245,158,11,.07)', border: '1px solid rgba(245,158,11,.22)' }}>
              ⬇ Download CV
            </a>
          )}
        </motion.div>
      </div>
    </section>
  )
}
