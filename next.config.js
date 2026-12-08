/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['192.168.1.96', '192.168.1.*'],
  typescript: {
    ignoreBuildErrors: true,
  },
  output: 'standalone',
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'ecampusapp.com',
          },
        ],
        destination: 'https://www.ecampusapp.com/:path*',
        permanent: true,
      },

      {
        source: '/blogs',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blogs/:slug*',
        destination: '/blog/:slug*',
        permanent: true,
      },
      {
        source: '/study',
        destination: '/lms',
        permanent: true,
      },
      {
        source: '/study/:slug*',
        destination: '/lms/:slug*',
        permanent: true,
      },
      // /careers is now the eCampus hiring page (app/careers). Old /careers/<job-role> links
      // still reach /jobs/<job-role>: app/careers/[slug] forwards any slug that isn't an opening.
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ]
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [55, 60, 75],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '**',
      },
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
}

module.exports = nextConfig