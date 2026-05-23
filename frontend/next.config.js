/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export',  // ❌ disabled to allow Server Middleware IP blocking
  images: {
    domains: ['localhost', '127.0.0.1'],
    remotePatterns: [
      { protocol: 'http', hostname: 'localhost', port: '8000', pathname: '/uploads/**' },
    ],
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  },
}

module.exports = nextConfig
