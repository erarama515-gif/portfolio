# Portfolio OS — Frontend

A premium, dark-themed portfolio dashboard built with **Next.js 14**, **React**, **Tailwind CSS**, **Framer Motion**, and **TypeScript**.

## Features

- **Public Portfolio Site** with animated sections (Hero, Profile, Projects, Services, Terminal, Architecture, Contact)
- **Admin Dashboard** with sidebar navigation
- **Live Typing Effect**, Neural Network Canvas, Custom Cursor, Scroll Progress
- **Glassmorphism UI** with gradient accents
- **JWT Authentication** for admin routes
- **API Integration** ready for backend connection

## Project Structure

```
src/
  app/              # Next.js App Router
    page.tsx        # Portfolio homepage (Server Component)
    layout.tsx      # Root layout
    globals.css     # Global styles & Tailwind
    admin/
      layout.tsx    # Admin layout with sidebar
      login/page.tsx
      dashboard/page.tsx
      projects/page.tsx
  components/
    ui/             # Reusable UI (Cursor, ScrollProgress, Toaster)
    portfolio/      # Portfolio sections (Hero, Navbar, etc.)
  lib/
    api.ts          # Axios API client & endpoints
  store/
    index.ts        # Zustand stores
  types/
    index.ts        # TypeScript interfaces
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production (static export)
npm run build
```

The static export will be generated in the `dist/` folder.

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Admin Credentials

Default: `admin` / `admin123`

## Notes

- `next.config.js` is configured with `output: 'export'` for static hosting.
- Images are unoptimized for static export compatibility.
- The portfolio page uses fallback data if the API is unreachable.
