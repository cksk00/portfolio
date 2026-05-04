/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',        // AWS 배포용
  images: {
    unoptimized: true,         // 로컬 이미지 업로드 호환
  },
}

module.exports = nextConfig
