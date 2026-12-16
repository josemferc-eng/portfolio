/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  turbopack: { root: process.cwd() },
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;