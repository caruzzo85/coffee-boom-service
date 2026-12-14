/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      ...["/articles", "/articles/1", "/articles/2"].map(source => ({
        source, destination: "/statti", statusCode: 301,
      })),
      { source: "/articles/:slug", destination: "/statti/:slug", statusCode: 301 },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

module.exports = nextConfig
