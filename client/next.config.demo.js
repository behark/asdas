/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
    unoptimized: true,
  },
  trailingSlash: true,
  output: 'export',
  distDir: 'out',
  env: {
    NEXT_PUBLIC_API_URL: '',
    NEXT_PUBLIC_SITE_URL: '',
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: '/api-mock/:path*',
      },
    ];
  },
};

module.exports = nextConfig;
