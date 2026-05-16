/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/agb", destination: "/termos", permanent: true },
      { source: "/datenschutz", destination: "/privacidade", permanent: true },
      { source: "/impressum", destination: "/institucional", permanent: true },
    ]
  },
}

export default nextConfig
