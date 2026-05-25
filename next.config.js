/** @type {import('next').Config} */
const nextConfig = {
  experimental: {
    fetchCache: 'force-no-store',
  }
}
module.exports = nextConfig
