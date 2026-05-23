'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Cookies from 'js-cookie'
import toast from 'react-hot-toast'

// ⚠️ غيّر البيانات دي لأي username/password جديد
const ADMIN_USER = 'admin'
const ADMIN_PASS = 'admin123'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Client-side authentication (no backend needed)
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      // Generate a fake JWT token
      const fakeToken = btoa(`${username}:${Date.now()}`)
      Cookies.set('admin_token', fakeToken, { expires: 7 })
      toast.success('Welcome back! 👋')
      router.push('/admin/dashboard')
    } else {
      toast.error('Invalid credentials')
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg,#04040a,#070710)' }}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="font-syne font-extrabold text-xl mb-2"
            style={{ background: 'linear-gradient(120deg,#fff,#6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            ◈ Portfolio OS
          </div>
          <div className="font-mono text-xs text-[#5a6070]">Admin Dashboard</div>
        </div>

        <div className="glass-card rounded-2xl p-7" style={{ border: '1px solid rgba(99,102,241,.18)' }}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block font-mono text-[.65rem] text-[#8f96a8] uppercase tracking-wider mb-1.5">Username</label>
              <input className="form-input" value={username} onChange={e => setUsername(e.target.value)}
                placeholder={ADMIN_USER} required autoFocus />
            </div>
            <div>
              <label className="block font-mono text-[.65rem] text-[#8f96a8] uppercase tracking-wider mb-1.5">Password</label>
              <input className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••" required />
            </div>
            <button type="submit" disabled={loading}
              className="w-full text-white font-semibold py-3 rounded-xl text-sm mt-1 transition-all duration-300 hover:opacity-85 disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', border: 'none', boxShadow: '0 0 24px rgba(99,102,241,.25)' }}>
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>
          <p className="text-center font-mono text-[.62rem] text-[#5a6070] mt-4">
            Default: {ADMIN_USER} / {ADMIN_PASS}
          </p>
        </div>
      </div>
    </div>
  )
}
