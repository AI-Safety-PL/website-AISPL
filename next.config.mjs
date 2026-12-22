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
      // Anonymous misconduct report form (Sexual Misconduct and Complaints Policy).
      // Temporary (307) so the target form can be swapped without browser caching.
      ...["/report", "/pl/report", "/en/report"].map((source) => ({
        source,
        destination: "https://forms.gle/kjxPLfG6QyXEu71L9",
        permanent: false,
      })),
      // Short, shareable links for common community resources.
      ...[
        { source: "/slack", destination: "https://forms.gle/J2yTVJXYcaMyR5i56" },
        { source: "/advice", destination: "https://forms.gle/J2yTVJXYcaMyR5i56" },
        { source: "/events", destination: "https://luma.com/aisafetypl" },
        { source: "/luma", destination: "https://luma.com/aisafetypl" },
      ].map(({ source, destination }) => ({
        source,
        destination,
        permanent: false,
      })),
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
