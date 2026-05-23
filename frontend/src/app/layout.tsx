import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from '@/components/ui/Toaster'

export const metadata: Metadata = {
  title: 'Portfolio OS — Senior Software Engineer',
  description: 'Full-stack engineer specializing in Python, FastAPI, React, AI systems, automation, CRM & ERP platforms.',
  keywords: 'software engineer, python, fastapi, react, nextjs, ai, automation, cairo',
  openGraph: {
    type: 'website',
    title: 'Portfolio OS — Senior Software Engineer',
    description: 'Full-stack engineer building intelligent systems, automation ecosystems, and AI-powered products.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#111',
              color: '#e2e2ef',
              border: '1px solid rgba(99,102,241,.25)',
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '.82rem',
            },
          }}
        />
      </body>
    </html>
  )
}
