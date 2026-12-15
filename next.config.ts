import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async rewrites() {
    const api = new URL(process.env.STAYPAK_API_URL || 'http://127.0.0.1:3000/api');
    return [
      { source: '/api/auth/:path*', destination: api.href.replace(/\/$/, '') + '/auth/:path*' },
      { source: '/uploads/avatars/:file', destination: api.origin + '/uploads/avatars/:file' },
    ];
  },
  experimental: { serverActions: { bodySizeLimit: '11mb' } },

  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
