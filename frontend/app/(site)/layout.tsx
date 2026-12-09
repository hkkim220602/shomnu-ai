"use client";

import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MainHeader } from "@/components/layout/main-header/MainHeader";
import { useSession } from "@/components/session-provider";

export default function SiteLayout({ children }: { children: ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const { session, setSession } = useSession();
    const [dark, setDark] = useState(false);
    const isTitanicPage = pathname === "/titanic";

    useEffect(() => {
        if (isTitanicPage) {
            window.scrollTo(0, 0);
        } else {
            document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
        }
    }, [isTitanicPage]);

    // 내부 링크는 새로고침 없이 이동해 인증 세션 상태를 유지
    function handlePageLink(event: MouseEvent<HTMLDivElement>) {
        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        const link = event.target instanceof Element ? event.target.closest("a") : null;

        if (
            !link ||
            link.target ||
            link.origin !== window.location.origin ||
            link.pathname === window.location.pathname
        ) {
            return;
        }

        event.preventDefault();
        router.push(link.pathname + link.search + link.hash);
    }

    // 로그아웃 처리
    function handleLogout() {
        setSession(null);
        router.push("/");
    }

    return (
        <div className="wrap" id="home" data-theme={dark ? "dark" : "light"} onClick={handlePageLink}>
            <MainHeader
                email={session?.email}
                onLogout={handleLogout}
                isTitanicPage={isTitanicPage}
                dark={dark}
                onToggleTheme={() => setDark((current) => !current)}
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
                        <a href="/">SHOMNU</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
