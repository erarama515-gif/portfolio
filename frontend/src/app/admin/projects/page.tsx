'use client'
import { useEffect, useState } from 'react'
import { projectsApi } from '@/lib/api'
import type { Project } from '@/types'
import toast from 'react-hot-toast'

const EMPTY: Omit<Project, 'id'> = {
  icon: '🚀', name: '', description: '', long_description: '',
  tags: [], demo_url: '', github_url: '', status: 'draft', sort_order: 0,
  metrics: [{ label: '', value: '' }, { label: '', value: '' }, { label: '', value: '' }],
}

export default function ProjectsAdminPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [editing, setEditing] = useState<(Project | typeof EMPTY) | null>(null)
  const [editId, setEditId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)

  const load = () => projectsApi.list().then(r => setProjects(r.data)).catch(() => {})
  useEffect(() => { load() }, [])

  const save = async () => {
    if (!editing) return
    setSaving(true)
    try {
      const fd = new FormData()
      Object.entries(editing).forEach(([k, v]) => {
        if (k === 'tags' || k === 'metrics') fd.append(k, JSON.stringify(v))
        else if (v !== null && v !== undefined) fd.append(k, String(v))
      })
      if (editId) await projectsApi.update(editId, fd)
      else await projectsApi.create(fd)
      toast.success('✅ Project saved')
      setEditing(null); setEditId(null); load()
    } catch { toast.error('Failed to save') }
    finally { setSaving(false) }
  }

  const del = async (id: number) => {
    if (!confirm('Delete this project?')) return
    await projectsApi.delete(id)
    toast.success('🗑 Deleted'); load()
  }

  return (
    <>
      <header className="px-6 py-4 flex items-center justify-between flex-shrink-0"
        style={{ background: 'rgba(4,4,10,.7)', borderBottom: '1px solid rgba(255,255,255,.055)', backdropFilter: 'blur(10px)' }}>
        <h1 className="font-syne font-bold text-[1rem]">📁 Projects Manager</h1>
        <button onClick={() => { setEditing({...EMPTY}); setEditId(null) }}
          className="text-white text-xs font-semibold px-4 py-2 rounded-xl transition hover:opacity-85"
          style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', border: 'none' }}>
          + Add Project
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-5">
        {/* List */}
        <div className="glass-card rounded-xl overflow-hidden mb-4">
          <div className="px-4 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,.055)' }}>
            <span className="text-sm font-semibold">{projects.length} Projects</span>
          </div>
          <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,.04)' }}>
            {projects.map(p => (
              <div key={p.id} className="flex items-center gap-3 px-4 py-3 hover:bg-white/[.02] transition-colors">
                <span className="text-[#5a6070] font-mono text-[.65rem] w-5">⠿</span>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                  style={{ background: 'rgba(99,102,241,.08)', border: '1px solid rgba(99,102,241,.18)' }}>{p.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-[#e2e2ef] truncate">{p.name}</div>
                  <div className="font-mono text-[.62rem] text-[#5a6070]">{p.tags.slice(0, 3).join(' · ')}</div>
                </div>
                <span className={`font-mono text-[.62rem] px-2 py-0.5 rounded-md ${p.status === 'live' ? 'text-emerald-400' : 'text-amber-400'}`}
                  style={{ background: p.status === 'live' ? 'rgba(16,185,129,.1)' : 'rgba(245,158,11,.1)', border: `1px solid ${p.status === 'live' ? 'rgba(16,185,129,.2)' : 'rgba(245,158,11,.2)'}` }}>
                  {p.status}
                </span>
                <button onClick={() => { setEditing({...p}); setEditId(p.id) }}
                  className="text-[.7rem] text-[#8f96a8] hover:text-white px-2.5 py-1 rounded-lg transition"
                  style={{ border: '1px solid rgba(255,255,255,.07)' }}>Edit</button>
                <button onClick={() => del(p.id)}
                  className="text-[.7rem] text-red-400/70 hover:text-red-400 px-2.5 py-1 rounded-lg transition"
                  style={{ border: '1px solid rgba(239,68,68,.15)' }}>Del</button>
              </div>
            ))}
          </div>
        </div>

        {/* Editor */}
        {editing && (
          <div className="glass-card rounded-xl overflow-hidden" style={{ border: '1px solid rgba(99,102,241,.22)' }}>
            <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(255,255,255,.055)' }}>
              <span className="text-sm font-semibold">{editId ? 'Edit Project' : 'New Project'}</span>
              <button onClick={() => { setEditing(null); setEditId(null) }} className="text-[#5a6070] hover:text-white text-lg leading-none">✕</button>
            </div>
            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[.62rem] text-[#8f96a8] uppercase tracking-wider mb-1.5">Icon (emoji)</label>
                <input className="form-input" value={editing.icon} onChange={e => setEditing({...editing, icon: e.target.value})} />
              </div>
              <div>
                <label className="block font-mono text-[.62rem] text-[#8f96a8] uppercase tracking-wider mb-1.5">Status</label>
                <select className="form-input" value={editing.status} onChange={e => setEditing({...editing, status: e.target.value as 'live'|'draft'})}>
                  <option value="live">Live</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block font-mono text-[.62rem] text-[#8f96a8] uppercase tracking-wider mb-1.5">Project Name</label>
                <input className="form-input" value={editing.name} onChange={e => setEditing({...editing, name: e.target.value})} />
              </div>
              <div className="md:col-span-2">
                <label className="block font-mono text-[.62rem] text-[#8f96a8] uppercase tracking-wider mb-1.5">Short Description</label>
                <input className="form-input" value={editing.description} onChange={e => setEditing({...editing, description: e.target.value})} />
              </div>
              <div className="md:col-span-2">
                <label className="block font-mono text-[.62rem] text-[#8f96a8] uppercase tracking-wider mb-1.5">Full Case Study Description</label>
                <textarea className="form-input" rows={4} value={editing.long_description || ''} onChange={e => setEditing({...editing, long_description: e.target.value})} />
              </div>
              <div>
                <label className="block font-mono text-[.62rem] text-[#8f96a8] uppercase tracking-wider mb-1.5">Tags (comma separated)</label>
                <input className="form-input" value={Array.isArray(editing.tags) ? editing.tags.join(', ') : editing.tags}
                  onChange={e => setEditing({...editing, tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean)})} />
              </div>
              <div>
                <label className="block font-mono text-[.62rem] text-[#8f96a8] uppercase tracking-wider mb-1.5">Demo URL</label>
                <input className="form-input" value={editing.demo_url || ''} onChange={e => setEditing({...editing, demo_url: e.target.value})} placeholder="https://..." />
              </div>
              <div>
                <label className="block font-mono text-[.62rem] text-[#8f96a8] uppercase tracking-wider mb-1.5">GitHub URL</label>
                <input className="form-input" value={editing.github_url || ''} onChange={e => setEditing({...editing, github_url: e.target.value})} placeholder="https://github.com/..." />
              </div>
              <div>
                <label className="block font-mono text-[.62rem] text-[#8f96a8] uppercase tracking-wider mb-1.5">Project Image</label>
                <input type="file" className="form-input" accept="image/*" onChange={e => {
                  if (e.target.files?.[0]) toast('Image will upload on save')
                }} />
              </div>
              <div className="md:col-span-2">
                <label className="block font-mono text-[.62rem] text-[#8f96a8] uppercase tracking-wider mb-2">Metrics (3 key numbers)</label>
                <div className="grid grid-cols-3 gap-2">
                  {(editing.metrics || [{label:'',value:''},{label:'',value:''},{label:'',value:''}]).map((m, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <input className="form-input text-center" placeholder="Value (e.g. 99%)" value={m.value}
                        onChange={e => { const ms = [...(editing.metrics||[])]; ms[i] = {...ms[i], value: e.target.value}; setEditing({...editing, metrics: ms}) }} />
                      <input className="form-input text-center text-[.75rem]" placeholder="Label" value={m.label}
                        onChange={e => { const ms = [...(editing.metrics||[])]; ms[i] = {...ms[i], label: e.target.value}; setEditing({...editing, metrics: ms}) }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="px-5 pb-5">
              <button onClick={save} disabled={saving}
                className="text-white font-semibold text-sm px-8 py-2.5 rounded-xl transition hover:opacity-85 disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', border: 'none' }}>
                {saving ? 'Saving...' : '💾 Save Project'}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
