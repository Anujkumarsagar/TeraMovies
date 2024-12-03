/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['i.pinimg.com', "image.tmdb.org"], // Add the domain here
  },
  experimental: {
    serverComponentsExternalPackages: ['swr']
  }
};

export default nextConfig;
