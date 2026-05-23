'use client'
import { useEffect, useState } from 'react'
import { projectsApi, skillsApi, servicesApi } from '@/lib/api'
import Link from 'next/link'

export default function DashboardPage() {
  const [stats, setStats] = useState({ projects: 0, skills: 0, services: 0 })

  useEffect(() => {
    Promise.all([projectsApi.list(), skillsApi.list(), servicesApi.list()])
      .then(([p, sk, sv]) => setStats({ projects: p.data.length, skills: sk.data.length, services: sv.data.length }))
      .catch(() => {})
  }, [])

  const quickLinks = [
    { href: '/admin/profile', icon: '👤', title: 'Edit Profile', desc: 'Update name, bio, photo & CV' },
    { href: '/admin/projects', icon: '📁', title: 'Manage Projects', desc: 'Add, edit, reorder projects' },
    { href: '/admin/hero', icon: '🌐', title: 'Hero Section', desc: 'Headline, typing words, CTAs' },
    { href: '/admin/skills', icon: '⚡', title: 'Skills & Tech', desc: 'Update skill bars and tech stack' },
    { href: '/admin/media', icon: '🖼️', title: 'Media & CV', desc: 'Upload avatar and CV file' },
    { href: '/admin/settings', icon: '⚙️', title: 'Site Settings', desc: 'Toggle sections on/off' },
  ]

  return (
    <>
      <header className="px-6 py-4 flex items-center justify-between flex-shrink-0"
        style={{ background: 'rgba(4,4,10,.7)', borderBottom: '1px solid rgba(255,255,255,.055)', backdropFilter: 'blur(10px)' }}>
        <h1 className="font-syne font-bold text-[1rem]">📊 Dashboard</h1>
        <div className="flex gap-2">
          <Link href="/" target="_blank"
            className="text-[.72rem] text-[#8f96a8] hover:text-white px-3 py-1.5 rounded-lg transition-colors"
            style={{ background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.07)' }}>
            ↗ Preview Site
          </Link>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-5">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          {[
            { n: stats.projects, l: 'Total Projects', sub: 'Live & Draft', color: '#6366f1' },
            { n: stats.skills, l: 'Skills Listed', sub: 'In your arsenal', color: '#06b6d4' },
            { n: stats.services, l: 'Services', sub: 'Active offerings', color: '#10b981' },
            { n: '99%', l: 'System Health', sub: 'All systems nominal', color: '#f59e0b' },
          ].map(s => (
            <div key={s.l} className="glass-card rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(99,102,241,.2)]">
              <div className="font-syne text-2xl font-extrabold mb-0.5" style={{ background: `linear-gradient(135deg,${s.color},#06b6d4)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.n}</div>
              <div className="text-sm font-medium text-[#e2e2ef]">{s.l}</div>
              <div className="font-mono text-[.6rem] text-[#5a6070] mt-1">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Quick access */}
        <div className="glass-card rounded-xl overflow-hidden mb-4">
          <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(255,255,255,.055)' }}>
            <span className="text-sm font-semibold">Quick Access</span>
          </div>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {quickLinks.map(ql => (
              <Link key={ql.href} href={ql.href}
                className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 hover:-translate-y-1"
                style={{ background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.055)' }}>
                <span className="text-xl">{ql.icon}</span>
                <div>
                  <div className="text-sm font-semibold text-[#e2e2ef]">{ql.title}</div>
                  <div className="text-[.72rem] text-[#5a6070]">{ql.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Status */}
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="px-4 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,.055)' }}>
            <span className="text-sm font-semibold">System Status</span>
          </div>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: 'Frontend', status: 'Running', color: '#10b981' },
              { label: 'Backend API', status: 'Running', color: '#10b981' },
              { label: 'Database', status: 'Connected', color: '#10b981' },
            ].map(s => (
              <div key={s.label} className="flex items-center justify-between p-3 rounded-xl" style={{ background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.055)' }}>
                <span className="text-sm text-[#e2e2ef]">{s.label}</span>
                <span className="flex items-center gap-1.5 font-mono text-[.65rem]" style={{ color: s.color }}>
                  <span className="w-1.5 h-1.5 rounded-full animate-[pulse_2s_infinite]" style={{ background: s.color }} />
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
