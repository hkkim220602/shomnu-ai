import type { NextConfig } from "next";

/**
 * Next.js 환경 설정
 */
const nextConfig: NextConfig = {
    /**
     * FastAPI Backend Proxy
     */
    async rewrites() {
        return [
            {
                source: "/api/:path*",
                destination: "http://127.0.0.1:8000/:path*",
            },
        ];
    },
};

export default nextConfig;
