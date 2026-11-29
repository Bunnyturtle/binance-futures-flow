import type { NextConfig } from "next";

// 작도 차트(CHARTLAB, Vite 앱)를 이 사이트의 /chart 아래로 중계한다.
// 작도 차트는 base '/chart/' 로 빌드되어 파일·API 주소가 모두 /chart/... 이다.
const CHARTLAB_ORIGIN = process.env.CHARTLAB_ORIGIN || "https://binance-chart-ten.vercel.app";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/chart", destination: `${CHARTLAB_ORIGIN}/chart` },
      { source: "/chart/:path*", destination: `${CHARTLAB_ORIGIN}/chart/:path*` },
    ];
  },
};

export default nextConfig;
