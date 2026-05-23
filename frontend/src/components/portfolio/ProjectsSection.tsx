'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Project } from '@/types'
import { getImageUrl } from '@/lib/api'

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="projects" className="py-24 px-6 max-w-[1160px] mx-auto">
      <div className="font-mono text-[.63rem] text-[#6366f1] tracking-[.17em] uppercase flex items-center gap-2 mb-2 opacity-80">
        <span>//</span> Work
      </div>
      <h2 className="font-syne font-extrabold text-[clamp(1.7rem,3vw,2.8rem)] tracking-tight mb-3">
        Selected <span className="gradient-text">Projects</span>
      </h2>
      <p className="text-[#8f96a8] text-[.88rem] leading-relaxed mb-10">Click any project to explore its architecture, metrics and full case study.</p>

      <div className="flex flex-col gap-2.5">
        {projects.filter(p => p.status === 'live').map((p, i) => (
          <motion.div key={p.id}
            initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * .06, ease: [.22, 1, .36, 1] }}
            className="rounded-2xl overflow-hidden cursor-pointer"
            style={{ background: 'rgba(255,255,255,.028)', border: `1px solid ${open === p.id ? 'rgba(99,102,241,.22)' : 'rgba(255,255,255,.058)'}`, transition: 'border-color .3s' }}
            onClick={() => setOpen(open === p.id ? null : p.id)}
          >
            {/* Header row */}
            <div className="flex items-center gap-4 px-6 py-4">
              <span className="font-mono text-[.68rem] text-[#5a6070] w-7">{String(i + 1).padStart(2, '0')}</span>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                style={{ background: 'rgba(99,102,241,.08)', border: '1px solid rgba(99,102,241,.18)' }}>{p.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="font-syne font-bold text-[.92rem]">{p.name}</div>
                <div className="text-[#8f96a8] text-[.75rem] mt-0.5">{p.description}</div>
              </div>
              <div className="hidden md:flex gap-1.5 flex-wrap">
                {p.tags.slice(0, 3).map(t => (
                  <span key={t} className="font-mono text-[.6rem] px-2 py-0.5 rounded-md text-[#8f96a8]"
                    style={{ background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.07)' }}>{t}</span>
                ))}
              </div>
              <span className="text-[#5a6070] text-sm ml-2 transition-transform duration-300"
                style={{ transform: open === p.id ? 'rotate(90deg)' : 'none' }}>›</span>
            </div>

            {/* Expanded body */}
            <AnimatePresence>
              {open === p.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  transition={{ ease: [.22, 1, .36, 1], duration: .4 }}
                  style={{ overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,.05)' }}
                >
                  <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {p.metrics?.map(m => (
                      <div key={m.label} className="text-center p-3 rounded-xl" style={{ background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.05)' }}>
                        <div className="font-syne text-xl font-extrabold gradient-text">{m.value}</div>
                        <div className="text-[#5a6070] text-[.68rem] mt-0.5">{m.label}</div>
                      </div>
                    ))}
                    {p.long_description && (
                      <p className="col-span-full text-[#8f96a8] text-[.82rem] leading-relaxed">{p.long_description}</p>
                    )}
                    {p.image_url && (
                      <div className="col-span-full rounded-xl overflow-hidden h-40">
                        <img src={getImageUrl(p.image_url)!} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="col-span-full flex gap-2 flex-wrap">
                      {p.demo_url && (
                        <a href={p.demo_url} target="_blank" rel="noreferrer"
                          className="text-[#6366f1] text-[.72rem] px-3 py-1.5 rounded-lg transition-all hover:bg-[#6366f1] hover:text-white"
                          style={{ border: '1px solid rgba(99,102,241,.25)' }}>Live Demo ↗</a>
                      )}
                      {p.github_url && (
                        <a href={p.github_url} target="_blank" rel="noreferrer"
                          className="text-[#6366f1] text-[.72rem] px-3 py-1.5 rounded-lg transition-all hover:bg-[#6366f1] hover:text-white"
                          style={{ border: '1px solid rgba(99,102,241,.25)' }}>GitHub ↗</a>
                      )}
                      <div className="flex gap-1 ml-auto">
                        {p.tags.map(t => (
                          <span key={t} className="font-mono text-[.6rem] px-2 py-1 rounded-md text-[#8f96a8]"
                            style={{ background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.07)' }}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
