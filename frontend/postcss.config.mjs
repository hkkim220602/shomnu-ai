/**
 * Next.js PostCSS Configuration
 *
 * - Tailwind CSS(shadcn) 처리 전용
 * - SHOMNU 스타일(styles/src)은 styles/postcss.config.mjs로 postcss-cli가 별도 컴파일
 */
export default {
    plugins: {
        "@tailwindcss/postcss": {},
    },
};
