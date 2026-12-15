/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/pl/konsultacje",
        destination: "/pl/mentoring-kariery",
        permanent: true,
      },
      {
        source: "/en/konsultacje",
        destination: "/en/mentoring-kariery",
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: "/.well-known/mojecertpl/verification",
        headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }],
      },
    ]
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "hebbkx1anhila5yf.public.blob.vercel-storage.com",
      },
    ],
  },
}

export default nextConfig
