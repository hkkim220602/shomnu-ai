import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

/**
 * Next.js 환경별 설정
 */
export default function nextConfig(phase: string): NextConfig {
    // 개발 서버 여부
    const isDev = phase === PHASE_DEVELOPMENT_SERVER;

    return {
        /**
         * 경로 Alias 설정
         */
        turbopack: {
            resolveAlias: {
                "shomnu-global.css": isDev ? "./styles/dist/global.css" : "./styles/dist/production/global.css",
            },
        },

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
}
