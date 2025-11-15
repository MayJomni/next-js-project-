// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: [], // Ajoutez vos domaines d'images ici
  },
}

module.exports = nextConfig