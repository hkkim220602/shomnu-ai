import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

/**
 * Vite 환경별 설정
 */
export default defineConfig(({ command }) => {
    // 배포용 빌드 여부
    const isBuild = command === "build";

    return {
        // 도메인 루트 기준 경로
        base: "/",

        /**
         * Vite 플러그인
         */
        plugins: [
            // Tailwind CSS 및 shadcn 지원
            tailwindcss(),
        ],

        /**
         * 경로 Alias 설정
         */
        resolve: {
            alias: {
                "@": fileURLToPath(new URL(".", import.meta.url)),

                "shomnu-global.css": fileURLToPath(
                    new URL(
                        isBuild ? "./styles/dist/production/global.css" : "./styles/dist/global.css",
                        import.meta.url
                    )
                ),
            },
        },

        /**
         * 개발 환경 Source Map 설정
         */
        dev: {
            sourcemap: {
                // 개발 환경에서 원본 스타일 파일 및 줄 번호 추적
                css: !isBuild,
            },
        },

        /**
         * CSS 환경 설정
         */
        css: {
            // PostCSS CLI와 중복 컴파일 방지
            postcss: {
                plugins: [],
            },
        },

        /**
         * 개발 서버 설정
         */
        server: {
            host: "127.0.0.1",

            port: 5173,

            strictPort: true,

            // FastAPI Backend Proxy
            proxy: {
                "/api": {
                    target: "http://127.0.0.1:8000",

                    changeOrigin: true,

                    ws: true,

                    rewrite: (path) => path.replace(/^\/api(?=\/|$)/, ""),
                },
            },
        },

        /**
         * 배포용 빌드 설정
         */
        build: {
            // 배포 결과물 경로
            outDir: "dist",

            // 기존 배포 결과물 제거
            emptyOutDir: true,

            // CSS를 하나의 파일로 통합
            cssCodeSplit: false,

            // CSS 압축
            cssMinify: true,

            // JavaScript 압축
            minify: true,

            // 배포용 Source Map 생성 방지
            sourcemap: false,

            /**
             * Vite 8 Rolldown 설정
             */
            rolldownOptions: {
                // 배포용 파일명 해시 처리
                output: {
                    entryFileNames: "assets/[hash].js",

                    chunkFileNames: "assets/[hash].js",

                    assetFileNames: "assets/[hash][extname]",
                },

                // 불필요한 모듈 경고 제외
                onwarn(warning, warn) {
                    if (warning.code === "MODULE_LEVEL_DIRECTIVE") {
                        return;
                    }

                    warn(warning);
                },
            },
        },
    };
});
