'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import type { Service, TerminalLog, TickerMessage } from '@/types'

export function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section id="services" className="py-24 px-6 max-w-[1160px] mx-auto">
      <div className="font-mono text-[.63rem] text-[#6366f1] tracking-[.17em] uppercase flex items-center gap-2 mb-2 opacity-80">
        <span>//</span> Services
      </div>
      <h2 className="font-syne font-extrabold text-[clamp(1.7rem,3vw,2.8rem)] tracking-tight mb-10">
        What I <span className="gradient-text">Build</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {services.map((s, i) => (
          <motion.div key={s.id}
            initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * .06, ease: [.22, 1, .36, 1] }}
            className="relative glass-card glass-card-hover rounded-xl p-5 overflow-hidden group"
          >
            <div className="text-xl mb-3">{s.icon}</div>
            <div className="font-syne font-bold text-[.9rem] mb-2">{s.title}</div>
            <div className="text-[#5a6070] text-[.78rem] leading-relaxed">{s.description}</div>
            <div className="accent-line group-hover:scale-x-100" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────────
const TAG_COLORS: Record<string, { bg: string; color: string }> = {
  SYS: { bg: 'rgba(99,102,241,.15)', color: '#6366f1' },
  AI:  { bg: 'rgba(139,92,246,.15)', color: '#a78bfa' },
  API: { bg: 'rgba(6,182,212,.15)',  color: '#06b6d4' },
  WS:  { bg: 'rgba(16,185,129,.15)', color: '#10b981' },
  DB:  { bg: 'rgba(245,158,11,.15)', color: '#fbbf24' },
}

export function TerminalSection({ logs }: { logs: TerminalLog[] }) {
  const bodyRef = useRef<HTMLDivElement>(null)
  const idx = useRef(0)

  useEffect(() => {
    const active = logs.filter(l => l.active)
    if (!active.length) return
    let timer: ReturnType<typeof setTimeout>

    const addLine = () => {
      const body = bodyRef.current
      if (!body) return
      const e = active[idx.current % active.length]
      idx.current++
      const time = new Date().toTimeString().slice(0, 8)
      const colors = TAG_COLORS[e.tag_type] || TAG_COLORS.SYS
      const div = document.createElement('div')
      div.className = 'flex gap-2 items-baseline opacity-0'
      div.style.animation = 'fadeUp .3s ease forwards'
      div.innerHTML = `
        <span class="font-mono text-[.6rem] flex-shrink-0" style="color:rgba(255,255,255,.2)">${time}</span>
        <span class="font-mono text-[.58rem] px-1 py-0.5 rounded flex-shrink-0 font-medium" style="background:${colors.bg};color:${colors.color}">${e.tag_type}</span>
        <span class="font-mono text-[.7rem] text-[#8f96a8]">${e.message}</span>
      `
      body.appendChild(div)
      if (body.children.length > 16) body.removeChild(body.firstChild!)
      body.scrollTop = body.scrollHeight
      timer = setTimeout(addLine, 900 + Math.random() * 700)
    }

    timer = setTimeout(addLine, 400)
    return () => clearTimeout(timer)
  }, [logs])

  return (
    <section className="py-24 px-6 max-w-[1160px] mx-auto">
      <div className="font-mono text-[.63rem] text-[#6366f1] tracking-[.17em] uppercase flex items-center gap-2 mb-2 opacity-80">
        <span>//</span> Live System
      </div>
      <h2 className="font-syne font-extrabold text-[clamp(1.7rem,3vw,2.8rem)] tracking-tight mb-3">
        Systems Running <span className="gradient-text">Live</span>
      </h2>
      <p className="text-[#8f96a8] text-[.88rem] leading-relaxed mb-8">A live simulation of production-grade system events — monitoring, AI inference, API flows, WebSockets.</p>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="rounded-2xl overflow-hidden"
        style={{ background: '#050510', border: '1px solid rgba(99,102,241,.16)', boxShadow: '0 30px 60px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.04)' }}>
        <div className="flex items-center gap-3 px-4 py-3" style={{ background: 'rgba(255,255,255,.018)', borderBottom: '1px solid rgba(255,255,255,.04)' }}>
          <div className="flex gap-1.5">
            {['#ef4444', '#f59e0b', '#22c55e'].map(c => <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />)}
          </div>
          <span className="font-mono text-[.63rem] text-[#5a6070] mx-auto">◈ sys.monitor — production cluster</span>
        </div>
        <div ref={bodyRef} className="p-5 h-60 overflow-y-auto leading-[1.9] scrollbar-none" style={{ scrollbarWidth: 'none' }} />
      </motion.div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────────
const ARCH_LAYERS = [
  { label: 'Client Layer', nodes: [{ icon: '🌐', name: 'Next.js', sub: 'CLIENT', cls: 'an-b' }, { icon: '📱', name: 'Mobile', sub: 'REACT NATIVE', cls: 'an-b' }] },
  { label: 'API Gateway', nodes: [{ icon: '⚡', name: 'FastAPI', sub: 'API GATEWAY', cls: 'an-a' }, { icon: '🔌', name: 'WebSocket', sub: 'REALTIME', cls: 'an-a' }, { icon: '🔐', name: 'JWT Auth', sub: 'SECURITY', cls: 'an-a' }] },
  { label: 'Data Layer', nodes: [{ icon: '🗄️', name: 'PostgreSQL', sub: 'DATABASE', cls: '' }, { icon: '⚙️', name: 'Celery', sub: 'TASKS', cls: '' }, { icon: '🔴', name: 'Redis', sub: 'CACHE', cls: '' }, { icon: '🧠', name: 'AI Engine', sub: 'INFERENCE', cls: 'an-c' }] },
  { label: 'Infrastructure', nodes: [{ icon: '🐳', name: 'Docker', sub: 'CONTAINERS', cls: '' }, { icon: '☁️', name: 'AWS', sub: 'CLOUD', cls: '' }, { icon: '🔄', name: 'CI/CD', sub: 'PIPELINES', cls: '' }] },
]

const NODE_STYLES: Record<string, React.CSSProperties> = {
  'an-a': { borderColor: 'rgba(99,102,241,.3)', background: 'rgba(99,102,241,.05)' },
  'an-b': { borderColor: 'rgba(6,182,212,.25)', background: 'rgba(6,182,212,.04)' },
  'an-c': { borderColor: 'rgba(16,185,129,.25)', background: 'rgba(16,185,129,.04)' },
  '': { borderColor: 'rgba(255,255,255,.058)', background: 'rgba(255,255,255,.028)' },
}

export function ArchitectureSection() {
  return (
    <section id="arch" className="py-24 px-6 max-w-[1160px] mx-auto">
      <div className="font-mono text-[.63rem] text-[#6366f1] tracking-[.17em] uppercase flex items-center gap-2 mb-2 opacity-80">
        <span>//</span> Architecture
      </div>
      <h2 className="font-syne font-extrabold text-[clamp(1.7rem,3vw,2.8rem)] tracking-tight mb-3">
        System Design <span className="gradient-text">At a Glance</span>
      </h2>
      <p className="text-[#8f96a8] text-[.88rem] leading-relaxed mb-10">Layered, resilient architecture across every production system I build.</p>

      <div className="flex flex-col items-center gap-3">
        {ARCH_LAYERS.map((layer, li) => (
          <div key={layer.label} className="w-full flex flex-col items-center gap-3">
            <div className="flex flex-wrap gap-2.5 justify-center">
              {layer.nodes.map(n => (
                <motion.div key={n.name}
                  initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: li * .08, ease: [.22, 1, .36, 1] }}
                  className="text-center px-4 py-3 rounded-xl cursor-default transition-all duration-300 hover:-translate-y-1"
                  style={{ border: '1px solid', minWidth: 110, ...NODE_STYLES[n.cls] }}
                >
                  <div className="text-lg mb-1">{n.icon}</div>
                  <div className="text-sm font-medium">{n.name}</div>
                  <div className="font-mono text-[.56rem] text-[#8f96a8] mt-0.5 tracking-widest">{n.sub}</div>
                </motion.div>
              ))}
            </div>
            {li < ARCH_LAYERS.length - 1 && (
              <div className="flex items-center gap-3 opacity-35">
                <div className="h-px w-16" style={{ background: 'linear-gradient(90deg,#6366f1,#06b6d4)' }} />
                <div className="w-1 h-1 rounded-full bg-[#6366f1] animate-[pulse_2s_infinite]" />
                <div className="h-px w-16" style={{ background: 'linear-gradient(90deg,#06b6d4,#6366f1)' }} />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────────
export function TickerBar({ messages }: { messages: TickerMessage[] }) {
  const active = messages.filter(m => m.active)
  if (!active.length) return null
  const items = [...active, ...active]

  return (
    <div className="overflow-hidden py-5" style={{ background: '#070710', borderTop: '1px solid rgba(255,255,255,.055)', borderBottom: '1px solid rgba(255,255,255,.055)' }}>
      <div className="flex gap-3 w-max animate-[ticker_30s_linear_infinite]">
        {items.map((m, i) => {
          const c = TAG_COLORS[m.tag_type] || TAG_COLORS.SYS
          return (
            <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-md whitespace-nowrap font-mono text-[.67rem]"
              style={{ background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.055)' }}>
              <span className="px-1.5 py-0.5 rounded text-[.58rem] font-medium" style={{ background: c.bg, color: c.color }}>{m.tag_type}</span>
              <span className="text-[#8f96a8]">{m.message}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
export function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 flex flex-col items-center text-center">
      <div className="font-mono text-[.63rem] text-[#6366f1] tracking-[.17em] uppercase flex items-center gap-2 mb-2 opacity-80">
        <span>//</span> Contact
      </div>
      <h2 className="font-syne font-extrabold text-[clamp(1.7rem,3vw,2.8rem)] tracking-tight mb-2">
        Let&apos;s Build <span className="gradient-text">Something Great</span>
      </h2>
      <p className="text-[#8f96a8] text-sm mb-8">Open to projects, collaborations, and senior engineering roles.</p>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="w-full max-w-[560px] glass-card rounded-2xl p-7 relative overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% -20%,rgba(99,102,241,.06),transparent 65%)' }} />
        <form className="relative flex flex-col gap-3" onSubmit={e => { e.preventDefault(); alert('Message sent! ✅') }}>
          <input className="form-input" placeholder="Your name" required />
          <input className="form-input" type="email" placeholder="Email address" required />
          <input className="form-input" placeholder="Project brief" />
          <textarea className="form-input" rows={4} placeholder="Tell me more about your project..." />
          <button type="submit"
            className="self-center text-white font-semibold text-sm px-8 py-3 rounded-full transition-all duration-300 hover:-translate-y-1 mt-1"
            style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', boxShadow: '0 0 30px rgba(99,102,241,.25)', border: 'none' }}>
            Send Message →
          </button>
        </form>
        <div className="flex gap-2.5 justify-center mt-5 flex-wrap">
          {[['⌥', 'GitHub'], ['◈', 'LinkedIn'], ['✉', 'Email'], ['𝕏', 'Twitter']].map(([icon, name]) => (
            <a key={name} href="#"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-[.73rem] text-[#8f96a8] transition-all duration-300 hover:text-white hover:-translate-y-1"
              style={{ background: 'rgba(255,255,255,.025)', border: '1px solid rgba(255,255,255,.055)' }}>
              {icon} {name}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
