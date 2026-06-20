/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // 个人主页仓库(username.github.io)不需要 basePath
  // 如果是项目仓库(如 portfolio),需要改为 basePath: '/portfolio'
};

module.exports = nextConfig;