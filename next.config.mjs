/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // The Gallery page was removed; send old links and search results home
  // instead of to a 404.
  async redirects() {
    return [{ source: "/gallery", destination: "/", permanent: true }];
  },
};

export default nextConfig;
