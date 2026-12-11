"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

// 현재 경로에 맞는 본문 랜드마크 속성 지정
export function SiteMain({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const isTitanicPage = pathname === "/titanic" || pathname.startsWith("/titanic/");

    return (
        <main
            className="main-container-wrap"
            id={isTitanicPage ? undefined : "classroom"}
            aria-label={isTitanicPage ? "타이타닉" : undefined}
        >
            <div className="main-container-inner">
                <div className="main-container-content">{children}</div>
            </div>
        </main>
    );
}
