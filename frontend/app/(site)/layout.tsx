"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MainHeader } from "@/components/layout/main-header/MainHeader";
import { useSession } from "@/stores/session-store";
import { useTheme } from "@/stores/theme-store";

export default function SiteLayout({ children }: { children: ReactNode }) {
    const router = useRouter();
    const isTitanicPage = usePathname() === "/titanic";
    const { session, setSession } = useSession();
    const { dark, toggleTheme } = useTheme();

    // 로그아웃 처리
    function handleLogout() {
        setSession(null);
        router.push("/");
    }

    return (
        <div className="wrap" id="home" data-theme={dark ? "dark" : "light"}>
            <MainHeader
                email={session?.email}
                onLogout={handleLogout}
                isTitanicPage={isTitanicPage}
                dark={dark}
                onToggleTheme={toggleTheme}
            />

            <main
                className="main-container-wrap"
                id={isTitanicPage ? undefined : "classroom"}
                aria-label={isTitanicPage ? "타이타닉" : undefined}
            >
                <div className="main-container-inner">
                    <div className="main-container-content">{children}</div>
                </div>
            </main>
            <footer className="main-footer-wrap">
                <div className="main-footer-inner">
                    <div className="main-footer-content">
                        <Link href="/">SHOMNU</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
