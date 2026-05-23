'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import type { Profile, TechStack, Skill, TimelineItem } from '@/types'
import { getImageUrl } from '@/lib/api'

interface ProfileSectionProps {
  profile: Profile
  tech: TechStack[]
  skills: Skill[]
  timeline: TimelineItem[]
}

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const step = Math.ceil(target / 40)
        const timer = setInterval(() => {
          setCount(c => { const next = Math.min(c + step, target); if (next >= target) clearInterval(timer); return next })
        }, 40)
      }
    }, { threshold: .4 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target])

  return <div ref={ref} className="font-syne text-[2rem] font-extrabold gradient-text">{count}{suffix}</div>
}

export function ProfileSection({ profile, tech, skills, timeline }: ProfileSectionProps) {
  const avatarUrl = getImageUrl(profile.avatar_url)
  const cvUrl = getImageUrl(profile.cv_url)

  return (
    <section id="about" className="py-24 px-6 max-w-[1160px] mx-auto">
      <div className="font-mono text-[.63rem] text-[#6366f1] tracking-[.17em] uppercase flex items-center gap-2 mb-2 opacity-80">
        <span>//</span> Profile
      </div>
      <h2 className="font-syne font-extrabold text-[clamp(1.7rem,3vw,2.8rem)] tracking-tight mb-12">
        Who I Am &amp; <span className="gradient-text">What I Build</span>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
        {/* Left card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ ease: [.22, 1, .36, 1] }}
          className="glass-card rounded-2xl p-7 text-center relative overflow-hidden"
          style={{ background: 'linear-gradient(145deg,rgba(99,102,241,.04),transparent)' }}
        >
          {/* Avatar */}
          <div className="relative w-[100px] h-[100px] mx-auto mb-5">
            <div className="w-full h-full rounded-full overflow-hidden border-2 flex items-center justify-center text-4xl"
              style={{ borderColor: 'rgba(99,102,241,.35)', background: 'linear-gradient(135deg,#6366f1,#06b6d4)' }}>
              {avatarUrl
                ? <img src={avatarUrl} alt={profile.name} className="w-full h-full object-cover" />
                : <span>👨‍💻</span>
              }
            </div>
            {/* Spinning ring */}
            <div className="absolute inset-[-5px] rounded-full animate-[spin_4s_linear_infinite]"
              style={{ border: '1.5px solid transparent', background: 'linear-gradient(#6366f1,#06b6d4,#6366f1) border-box', WebkitMask: 'linear-gradient(#fff 0 0) padding-box,linear-gradient(#fff 0 0)', WebkitMaskComposite: 'destination-out', maskComposite: 'exclude' }} />
          </div>

          <div className="font-syne font-extrabold text-lg mb-1">{profile.name}</div>
          <div className="font-mono text-[.75rem] mb-3" style={{ color: '#6366f1' }}>{profile.role}</div>
          <p className="text-[#8f96a8] text-[.79rem] leading-relaxed mb-5">{profile.bio}</p>

          <div className="flex flex-col gap-3 text-left mb-5">
            {[
              { icon: '📍', label: 'Location', val: profile.location },
              { icon: '💼', label: 'Experience', val: profile.experience },
              { icon: '🎯', label: 'Focus', val: profile.focus },
              { icon: '✉️', label: 'Email', val: profile.email },
            ].map(m => (
              <div key={m.label} className="flex items-center gap-2.5 text-sm">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs flex-shrink-0"
                  style={{ background: 'rgba(99,102,241,.08)', border: '1px solid rgba(99,102,241,.18)' }}>{m.icon}</div>
                <div>
                  <div className="font-mono text-[.62rem] text-[#5a6070] uppercase tracking-wider">{m.label}</div>
                  <div className="text-[.8rem] text-[#e2e2ef]">{m.val}</div>
                </div>
              </div>
            ))}
          </div>

          {cvUrl && (
            <a href={cvUrl} download
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm text-white transition-all duration-300 hover:-translate-y-1"
              style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)', boxShadow: '0 0 0 0 rgba(245,158,11,0)' }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 8px 20px rgba(245,158,11,.3)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 0 0 0 rgba(245,158,11,0)')}
            >
              ⬇ Download CV (PDF)
            </a>
          )}
        </motion.div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: .1, ease: [.22, 1, .36, 1] }}
            className="glass-card rounded-xl p-5">
            <div className="font-mono text-[.63rem] text-[#6366f1] uppercase tracking-wider mb-4">// achievements</div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { target: 50, suffix: '+', label: 'Projects Shipped' },
                { target: 7, suffix: '+', label: 'Years Experience' },
                { target: 15, suffix: '+', label: 'Technologies' },
              ].map(s => (
                <div key={s.label} className="text-center p-3 rounded-xl" style={{ background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.05)' }}>
                  <CountUp target={s.target} suffix={s.suffix} />
                  <div className="text-[#5a6070] text-[.68rem] mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Tech stack */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: .15, ease: [.22, 1, .36, 1] }}
            className="glass-card rounded-xl p-5">
            <div className="font-mono text-[.63rem] text-[#6366f1] uppercase tracking-wider mb-4">// tech stack</div>
            <div className="flex flex-wrap gap-2">
              {tech.map(t => (
                <div key={t.id}
                  className="flex items-center gap-1.5 text-[.72rem] px-2.5 py-1.5 rounded-lg transition-all duration-300 hover:-translate-y-1 cursor-default"
                  style={{ background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.07)' }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: t.color }} />
                  {t.name}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: .2, ease: [.22, 1, .36, 1] }}
            className="glass-card rounded-xl p-5">
            <div className="font-mono text-[.63rem] text-[#6366f1] uppercase tracking-wider mb-4">// core skills</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skills.slice(0, 8).map(s => (
                <div key={s.id}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-[.8rem]">{s.name}</span>
                    <span className="font-mono text-[.68rem] text-[#5a6070]">{s.percentage}%</span>
                  </div>
                  <div className="h-[2px] rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,.05)' }}>
                    <div className="h-full rounded-full skill-fill"
                      style={{ background: 'linear-gradient(90deg,#6366f1,#06b6d4)', width: 0 }}
                      data-width={s.percentage}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: .25, ease: [.22, 1, .36, 1] }}
            className="glass-card rounded-xl p-5">
            <div className="font-mono text-[.63rem] text-[#6366f1] uppercase tracking-wider mb-4">// journey</div>
            <div className="relative pl-5">
              <div className="absolute left-0 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(180deg,#6366f1,#06b6d4,transparent)' }} />
              {timeline.map((t, i) => (
                <div key={t.id} className="relative mb-4 pl-2 last:mb-0">
                  <div className="absolute -left-[19px] top-[6px] w-2 h-2 rounded-full" style={{ background: '#6366f1', boxShadow: '0 0 10px rgba(99,102,241,.5)' }} />
                  <div className="font-mono text-[.62rem] text-[#6366f1] mb-1">{t.year}</div>
                  <div className="font-semibold text-[.83rem] mb-1">{t.title}</div>
                  <div className="text-[#8f96a8] text-[.75rem] leading-relaxed">{t.subtitle}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
