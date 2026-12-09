import type { ReactNode } from "react";
import Link from "next/link";
import { MainHeader } from "@/components/layout/main-header/MainHeader";
import { SiteMain } from "@/components/layout/site-main";
import { SiteTheme } from "@/components/layout/site-theme";

export default function SiteLayout({ children }: { children: ReactNode }) {
    return (
        <SiteTheme>
            <MainHeader />
            <SiteMain>{children}</SiteMain>
            <footer className="main-footer-wrap">
                <div className="main-footer-inner">
                    <div className="main-footer-content">
                        <Link href="/">SHOMNU</Link>
                    </div>
                </div>
            </footer>
        </SiteTheme>
    );
}
