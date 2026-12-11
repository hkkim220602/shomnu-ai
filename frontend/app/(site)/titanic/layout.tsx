import type { ReactNode } from "react";
import { TitanicSidebar } from "@/app/(site)/titanic/TitanicSidebar";

/**
 * 타이타닉 화면: 좌측 메뉴 + 우측 본문
 */
export default function TitanicLayout({ children }: { children: ReactNode }) {
    return (
        <div className="titanic-layout">
            <TitanicSidebar />
            <div className="titanic-layout-content">{children}</div>
        </div>
    );
}
