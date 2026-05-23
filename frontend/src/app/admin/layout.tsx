'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import Cookies from 'js-cookie'

const NAV = [
  { label: 'Overview', items: [
    { href: '/admin/dashboard', icon: '📊', name: 'Dashboard' },
  ]},
  { label: 'Content', items: [
    { href: '/admin/profile', icon: '👤', name: 'Profile' },
    { href: '/admin/hero', icon: '🌐', name: 'Hero Section' },
    { href: '/admin/projects', icon: '📁', name: 'Projects' },
    { href: '/admin/skills', icon: '⚡', name: 'Skills & Tech' },
    { href: '/admin/services', icon: '🛠️', name: 'Services' },
    { href: '/admin/timeline', icon: '🗓️', name: 'Timeline' },
  ]},
  { label: 'System', items: [
    { href: '/admin/terminal', icon: '💻', name: 'Terminal Logs' },
    { href: '/admin/ticker', icon: '📡', name: 'Ticker Messages' },
    { href: '/admin/social', icon: '🔗', name: 'Social Links' },
  ]},
  { label: 'Settings', items: [
    { href: '/admin/seo', icon: '🔍', name: 'SEO / Meta' },
    { href: '/admin/media', icon: '🖼️', name: 'Media & CV' },
    { href: '/admin/settings', icon: '⚙️', name: 'Site Settings' },
  ]},
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState<{ username: string } | null>(null)

  useEffect(() => {
    if (pathname === '/admin/login') return

    const token = Cookies.get('admin_token')
    if (!token) { 
      router.push('/admin/login')
      return 
    }

    // Decode fake token to get username
    try {
      const decoded = atob(token)
      const username = decoded.split(':')[0]
      setUser({ username })
    } catch {
      Cookies.remove('admin_token')
      router.push('/admin/login')
    }
  }, [pathname, router])

  if (pathname === '/admin/login') return <>{children}</>

  const logout = () => { 
    Cookies.remove('admin_token')
    router.push('/admin/login') 
  }

  return (
    <div className="admin-body flex h-screen overflow-hidden" style={{ background: '#04040a', cursor: 'default' }}>
      <aside className="w-52 flex-shrink-0 flex flex-col overflow-y-auto" style={{ background: '#070710', borderRight: '1px solid rgba(255,255,255,.055)' }}>
        <div className="px-4 py-4 font-syne font-extrabold text-sm" style={{ borderBottom: '1px solid rgba(255,255,255,.055)', background: 'linear-gradient(120deg,#fff,#6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          ◈ Portfolio OS
        </div>
        <div className="px-3 py-3 flex items-center gap-2.5" style={{ borderBottom: '1px solid rgba(255,255,255,.055)' }}>
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>
            {user?.username?.[0]?.toUpperCase() || 'A'}
          </div>
          <div>
            <div className="text-xs font-semibold text-[#e2e2ef]">{user?.username || 'Admin'}</div>
            <div className="font-mono text-[.6rem] text-[#5a6070]">administrator</div>
          </div>
        </div>
        <nav className="px-2 py-3 flex-1">
          {NAV.map(group => (
            <div key={group.label} className="mb-2">
              <div className="px-2 py-1.5 font-mono text-[.57rem] uppercase tracking-widest text-[#5a6070] font-semibold">{group.label}</div>
              {group.items.map(item => (
                <Link key={item.href} href={item.href}
                  className={`sidebar-item mb-0.5 ${pathname === item.href ? 'active' : 'text-[#8f96a8]'}`}>
                  <span className="text-sm w-4 text-center">{item.icon}</span>
                  <span className="text-[.76rem]">{item.name}</span>
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="px-3 py-3" style={{ borderTop: '1px solid rgba(255,255,255,.055)' }}>
          <Link href="/" target="_blank"
            className="flex items-center gap-2 text-[.72rem] text-[#8f96a8] hover:text-white px-2 py-1.5 rounded-lg transition-colors mb-1">
            ↗ View Portfolio
          </Link>
          <button onClick={logout}
            className="flex items-center gap-2 text-[.72rem] text-[#8f96a8] hover:text-red-400 px-2 py-1.5 rounded-lg transition-colors w-full">
            ⬡ Sign Out
          </button>
        </div>
      </aside>
      <div className="flex-1 flex flex-col overflow-hidden">{children}</div>
    </div>
  )
}
