/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.jenningssolicitors.com',
        pathname: '/img/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },
  // Enable static exports for optimal performance
  output: 'standalone',
  // Compression
  compress: true,
  // Performance optimizations
  swcMinify: true,
  poweredByHeader: false,
  // Generate sitemap and robots.txt automatically
  generateBuildId: async () => {
    return 'jennings-solicitors-build'
  },
}

module.exports = nextConfig
