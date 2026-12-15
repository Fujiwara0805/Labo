/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  // レスポンスヘッダーから "X-Powered-By: Next.js" を外し、使用技術を外部に伝えない
  poweredByHeader: false,
};

module.exports = nextConfig;
