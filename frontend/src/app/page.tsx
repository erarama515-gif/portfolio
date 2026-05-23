'use client'
import { useEffect, useState } from 'react'
import { portfolioApi } from '@/lib/api'
import { Cursor } from '@/components/ui/Cursor'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { Navbar } from '@/components/portfolio/Navbar'
import { Hero } from '@/components/portfolio/Hero'
import { ProfileSection } from '@/components/portfolio/ProfileSection'
import { ProjectsSection } from '@/components/portfolio/ProjectsSection'
import {
  ServicesSection, TerminalSection, ArchitectureSection,
  TickerBar, ContactSection
} from '@/components/portfolio/Sections'
import type { PortfolioData } from '@/types'
import Link from 'next/link'

const ALLOWED_IP = process.env.NEXT_PUBLIC_ADMIN_IP || ''

const FALLBACK: PortfolioData = {
  profile: {
    id: 1, name: 'Ahmed Hassan', role: 'Senior Software Engineer',
    bio: 'I architect and ship software systems that scale — from lean automation scripts to enterprise-grade platforms.',
    location: 'Cairo, Egypt', experience: '7+ Years', focus: 'Systems · AI · Automation', email: 'hello@engineer.dev',
  },
  hero: {
    id: 1, headline: 'Architecting Systems',
    subheadline: 'Full-stack engineer crafting intelligent backends, automation ecosystems, and AI-powered products — end to end, at scale.',
    typing_words: ['Scale Infinitely', 'Think in Systems', 'Run Autonomously', 'Exceed Expectations'],
    cta_primary: 'View Work →', cta_secondary: "Let's Talk",
    show_cv_btn: true, show_status_badge: true, status_text: 'Available · Cairo, Egypt',
    bg_neural: true, bg_grid: true,
  },
  projects: [
    { id: 1, icon: '🧠', name: 'AI-Powered CRM', description: 'Intelligent CRM with AI lead scoring, automated follow-ups, and predictive analytics.', tags: ['Python', 'FastAPI', 'React', 'OpenAI'], status: 'live', sort_order: 1, metrics: [{ label: 'Active Users', value: '12k' }, { label: 'Lead Accuracy', value: '94%' }, { label: 'Avg Load', value: '2.1s' }], long_description: 'Built a multi-tenant CRM with AI-powered lead scoring, automated follow-up sequences, and a real-time analytics dashboard. Reduced manual data entry by 80%.' },
    { id: 2, icon: '⚡', name: 'Real-Time Monitor', description: 'Infrastructure monitoring with WebSocket live dashboards and anomaly detection.', tags: ['Python', 'WebSockets', 'Redis', 'Next.js'], status: 'live', sort_order: 2, metrics: [{ label: 'Uptime SLA', value: '99.98%' }, { label: 'Avg Latency', value: '8ms' }, { label: 'Events/Day', value: '1M+' }] },
    { id: 3, icon: '🏭', name: 'Enterprise ERP', description: 'Full ERP covering inventory, finance, HR, and supply chain with role-based access.', tags: ['Django', 'PostgreSQL', 'React', 'Docker'], status: 'live', sort_order: 3, metrics: [{ label: 'Daily Users', value: '500+' }, { label: 'Ops Efficiency', value: '60%' }, { label: 'Rating', value: '4.8/5' }] },
    { id: 4, icon: '🤖', name: 'Automation Orchestrator', description: 'No-code automation builder with visual workflow editor and Python execution engine.', tags: ['Python', 'Celery', 'Next.js', 'AWS'], status: 'live', sort_order: 4, metrics: [{ label: 'Flows', value: '200+' }, { label: 'Productivity', value: '10x' }, { label: 'Reliability', value: '99.9%' }] },
    { id: 5, icon: '🌐', name: 'SaaS Platform', description: 'Multi-tenant SaaS with Stripe billing, onboarding, and advanced analytics.', tags: ['Next.js', 'FastAPI', 'Stripe', 'Vercel'], status: 'live', sort_order: 5, metrics: [{ label: 'ARR', value: '$180k' }, { label: 'Retention', value: '98%' }, { label: 'P95', value: '<100ms' }] },
  ],
  skills: [
    { id: 1, name: 'Python', percentage: 97, category: 'Backend', sort_order: 1 },
    { id: 2, name: 'FastAPI', percentage: 94, category: 'Backend', sort_order: 2 },
    { id: 3, name: 'React / Next.js', percentage: 93, category: 'Frontend', sort_order: 3 },
    { id: 4, name: 'TypeScript', percentage: 89, category: 'Frontend', sort_order: 4 },
    { id: 5, name: 'System Architecture', percentage: 88, category: 'Systems', sort_order: 5 },
    { id: 6, name: 'AI Integrations', percentage: 87, category: 'Systems', sort_order: 6 },
    { id: 7, name: 'Automation', percentage: 96, category: 'Systems', sort_order: 7 },
    { id: 8, name: 'PostgreSQL', percentage: 88, category: 'Backend', sort_order: 8 },
  ],
  tech_stack: [
    { id: 1, name: 'Python', color: '#3b82f6', sort_order: 1 },
    { id: 2, name: 'FastAPI', color: '#6366f1', sort_order: 2 },
    { id: 3, name: 'React', color: '#06b6d4', sort_order: 3 },
    { id: 4, name: 'Next.js', color: '#8b5cf6', sort_order: 4 },
    { id: 5, name: 'TypeScript', color: '#10b981', sort_order: 5 },
    { id: 6, name: 'PostgreSQL', color: '#f59e0b', sort_order: 6 },
    { id: 7, name: 'Redis', color: '#ef4444', sort_order: 7 },
    { id: 8, name: 'Docker', color: '#3b82f6', sort_order: 8 },
    { id: 9, name: 'OpenAI', color: '#a78bfa', sort_order: 9 },
    { id: 10, name: 'TailwindCSS', color: '#06b6d4', sort_order: 10 },
  ],
  services: [
    { id: 1, icon: '⚙️', title: 'Full Stack Development', description: 'End-to-end apps from API to UI, built for performance and scale.', sort_order: 1 },
    { id: 2, icon: '🐍', title: 'Python Backend', description: 'FastAPI/Django with async architecture and clean API design.', sort_order: 2 },
    { id: 3, icon: '🎨', title: 'Frontend Engineering', description: 'React/Next.js with animations and pixel-perfect precision.', sort_order: 3 },
    { id: 4, icon: '🤖', title: 'Automation Systems', description: 'Custom automation eliminating repetitive workflows at scale.', sort_order: 4 },
    { id: 5, icon: '🏢', title: 'CRM / ERP Systems', description: 'Tailored business management systems for your exact workflows.', sort_order: 5 },
    { id: 6, icon: '🧠', title: 'AI Integrations', description: 'Embed GPT, embeddings, vector search, and agents into production.', sort_order: 6 },
    { id: 7, icon: '🖥️', title: 'Desktop Applications', description: 'Cross-platform Python desktop apps with beautiful UIs.', sort_order: 7 },
    { id: 8, icon: '🏗️', title: 'System Architecture', description: 'Scalable infra: microservices, queues, caching, CI/CD.', sort_order: 8 },
  ],
  timeline: [
    { id: 1, year: '2024–Now', title: 'Lead Engineer — AI SaaS Startup', subtitle: 'Architecting multi-tenant AI CRM platform from zero to production.', sort_order: 1 },
    { id: 2, year: '2022–2024', title: 'Senior Developer — ERP Systems', subtitle: 'Built full-featured ERP covering finance, HR, supply chain for 500+ users.', sort_order: 2 },
    { id: 3, year: '2020–2022', title: 'Full Stack Engineer', subtitle: 'Delivered 20+ web apps, automation tools, and APIs for global clients.', sort_order: 3 },
    { id: 4, year: '2018–2020', title: 'Backend Developer — Python', subtitle: 'Started with Django/FastAPI backends and RESTful API design.', sort_order: 4 },
  ],
  terminal_logs: [
    { id: 1, tag: 'System', tag_type: 'SYS', message: 'Boot complete · env: production', sort_order: 1, active: true },
    { id: 2, tag: 'WS', tag_type: 'WS', message: 'WebSocket server listening on :8001', sort_order: 2, active: true },
    { id: 3, tag: 'AI', tag_type: 'AI', message: 'Model loaded · context: 128k tokens', sort_order: 3, active: true },
    { id: 4, tag: 'API', tag_type: 'API', message: 'POST /api/leads — 200 OK · 11ms', sort_order: 4, active: true },
    { id: 5, tag: 'SYS', tag_type: 'SYS', message: 'Celery: 8 workers running · 0 failed', sort_order: 5, active: true },
    { id: 6, tag: 'AI', tag_type: 'AI', message: 'Lead score: 0.87 — flagged HIGH VALUE', sort_order: 6, active: true },
    { id: 7, tag: 'API', tag_type: 'API', message: '144 requests processed in last 10s', sort_order: 7, active: true },
    { id: 8, tag: 'DB', tag_type: 'DB', message: 'Cache hit rate: 96.1% — Redis healthy', sort_order: 8, active: true },
  ],
  ticker_messages: [
    { id: 1, tag: 'SYS', tag_type: 'SYS', message: 'Monitoring cluster — 3 nodes healthy', active: true },
    { id: 2, tag: 'AI', tag_type: 'AI', message: 'Predictive engine initialized · v2.4', active: true },
    { id: 3, tag: 'API', tag_type: 'API', message: '12,842 requests processed · avg 14ms', active: true },
    { id: 4, tag: 'WS', tag_type: 'WS', message: '48 live socket connections active', active: true },
    { id: 5, tag: 'SYS', tag_type: 'SYS', message: 'Celery workers: 8 running · 0 failed', active: true },
    { id: 6, tag: 'AI', tag_type: 'AI', message: 'Embedding batch complete · 2,048 vectors', active: true },
  ],
  social_links: [
    { id: 1, platform: 'GitHub', icon: '⌥', url: 'https://github.com' },
    { id: 2, platform: 'LinkedIn', icon: '◈', url: 'https://linkedin.com' },
    { id: 3, platform: 'Email', icon: '✉', url: 'mailto:hello@engineer.dev' },
    { id: 4, platform: 'Twitter', icon: '𝕏', url: 'https://twitter.com' },
  ],
  seo: { id: 1, title: 'Portfolio OS', description: 'Senior Software Engineer', keywords: 'python, react, ai, engineer', og_image: '', canonical_url: '', twitter_handle: '' },
  settings: { show_hire_btn: true, show_terminal: true, show_ticker: true, show_architecture: true, show_contact_form: true, show_cv_btn: true, available_for_work: true },
}

export default function HomePage() {
  const [data, setData] = useState<PortfolioData>(FALLBACK)
  const [showAdmin, setShowAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check IP
    fetch('https://api.ipify.org?format=json')
      .then(r => r.json())
      .then(d => {
        const ip = d?.ip || ''
        if ((ALLOWED_IP && ip === ALLOWED_IP) || ip === '127.0.0.1' || ip.startsWith('192.168.') || ip.startsWith('10.')) {
          setShowAdmin(true)
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))

    // Load portfolio data
    portfolioApi.getAll()
      .then(r => setData(r.data))
      .catch(() => {})
  }, [])

  const { profile, hero, projects, skills, tech_stack, services, timeline, terminal_logs, ticker_messages, settings } = data

  return (
    <>
      <Cursor />
      <ScrollProgress />
      <Navbar profile={profile} settings={settings} />

      {/* Admin button — only visible from your IP */}
      {showAdmin && (
        <div className="fixed bottom-6 right-6 z-50">
          <Link href="/admin/dashboard"
            className="flex items-center gap-2 text-white text-xs font-semibold px-5 py-3 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', boxShadow: '0 0 24px rgba(99,102,241,.35)' }}>
            ⚙️ Admin Panel
          </Link>
        </div>
      )}

      <main>
        <Hero hero={hero} profile={profile} />
        {settings.show_ticker && <TickerBar messages={ticker_messages} />}

        <ProfileSection profile={profile} tech={tech_stack} skills={skills} timeline={timeline} />

        <div className="h-px mx-6" style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,.05),transparent)' }} />

        {settings.show_terminal && <TerminalSection logs={terminal_logs} />}

        <div className="h-px mx-6" style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,.05),transparent)' }} />

        {settings.show_architecture && <ArchitectureSection />}

        <div className="h-px mx-6" style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,.05),transparent)' }} />

        <ProjectsSection projects={projects} />

        <div className="h-px mx-6" style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,.05),transparent)' }} />

        <ServicesSection services={services} />

        <div className="h-px mx-6" style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,.05),transparent)' }} />

        {settings.show_contact_form && <ContactSection />}
      </main>

      <footer className="max-w-[1160px] mx-auto px-6 py-7 text-center font-mono text-[.7rem] text-[#5a6070]"
        style={{ borderTop: '1px solid rgba(255,255,255,.055)' }}>
        sys.engineer · Cairo, EG · Built with precision · © {new Date().getFullYear()}
      </footer>
    </>
  )
}
