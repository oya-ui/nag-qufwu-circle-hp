/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // GitHub Pages でリポジトリ名のパスに公開する場合は basePath を有効に
  // basePath: process.env.NODE_ENV === 'production' ? '/nag-qufwu-circle-hp' : '',
  // assetPrefix: process.env.NODE_ENV === 'production' ? '/nag-qufwu-circle-hp/' : '',
}

export default nextConfig
