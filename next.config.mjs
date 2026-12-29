/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Preview proxies answer /_next/image themselves and return 400, so every
    // product photo would render blank there. The source photos are already
    // ~1200×900 JPEGs (40–110 KB), so serve the files directly instead.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600, 1920],
  },
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
