import type { LearnNote } from "@/app/learn/learn-types";

export const nextjsAppRouterNote: LearnNote = {
    slug: "nextjs-app-router",
    category: "Next.js",
    title: "Next.js App Router 기본 구조",
    date: "2026-12-09",
    summary: "폴더 기반 라우팅과 Server / Client Component의 역할",
    sections: [
        {
            id: "app-router",
            title: "App Router란?",
            level: 2,
            content: (
                <div className="learn-callout">
                    <p>
                        <strong>App Router:</strong> <code>app</code> 폴더 구조가 그대로 URL 경로가 되는 Next.js의
                        라우팅 방식이다. 폴더 안의 <code>page.tsx</code>가 해당 경로의 화면이 된다.
                    </p>
                </div>
            ),
        },
        {
            id: "special-files",
            title: "주요 파일 규칙",
            level: 3,
            content: (
                <ul>
                    <li>
                        <code>page.tsx</code>: 경로의 화면
                    </li>
                    <li>
                        <code>layout.tsx</code>: 하위 경로가 공유하는 레이아웃
                    </li>
                    <li>
                        <code>[slug]</code>: URL 값을 받는 동적 경로
                    </li>
                    <li>
                        <code>(group)</code>: URL에 포함되지 않는 라우트 그룹
                    </li>
                </ul>
            ),
        },
        {
            id: "components",
            title: "Server Component와 Client Component",
            level: 2,
            content: (
                <>
                    <p>
                        App Router의 컴포넌트는 기본적으로 Server Component이다. 서버에서 렌더링되므로 브라우저로 보내는
                        JavaScript가 줄어든다.
                    </p>
                    <pre>
                        <code>{`"use client";\n\nexport function Counter() {\n    const [count, setCount] = useState(0);\n    // ...\n}`}</code>
                    </pre>
                    <p>
                        상태, 이벤트, 브라우저 API가 필요할 때만 파일 맨 위에 <code>&quot;use client&quot;</code>를
                        선언해 Client Component로 만든다.
                    </p>
                </>
            ),
        },
    ],
};
