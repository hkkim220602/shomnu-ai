"use client";

import { ChevronRight, FileText, Ship } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuGroups = [
    {
        category: "프로젝트",
        links: [{ href: "/titanic", title: "생존자 예측" }],
    },
    {
        category: "데이터",
        links: [
            { href: "/titanic/train", title: "학습 데이터 승객" },
            { href: "/titanic/test", title: "테스트 데이터 승객" },
            { href: "/titanic/survivors", title: "학습 데이터 생존자" },
        ],
    },
] as const;

export function TitanicSidebar() {
    const pathname = usePathname();

    return (
        <aside className="titanic-sidebar" aria-label="타이타닉 메뉴">
            <div className="titanic-sidebar-profile">
                <div className="titanic-sidebar-icon">
                    <Ship aria-hidden="true" />
                </div>
                <strong>타이타닉</strong>
            </div>

            <nav className="titanic-sidebar-nav" aria-label="분류">
                <ul className="titanic-sidebar-list">
                    {menuGroups.map(({ category, links }) => (
                        <li key={category}>
                            <details
                                className="titanic-sidebar-category"
                                open={links.some(({ href }) => href === pathname)}
                            >
                                <summary>
                                    <span>{category}</span>
                                    <ChevronRight aria-hidden="true" />
                                </summary>
                                <ul>
                                    {links.map(({ href, title }) => (
                                        <li key={href}>
                                            <Link href={href} aria-current={href === pathname ? "page" : undefined}>
                                                <FileText aria-hidden="true" />
                                                <span>{title}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </details>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}
