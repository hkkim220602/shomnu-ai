"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { groups, shortcuts } from "@/features/data/main/main-nav";

export function MainNav({ email }: { email?: string }) {
    const [open, setOpen] = useState(false);
    const root = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;

        function closeOutside(event: PointerEvent) {
            if (event.target instanceof Node && !root.current?.contains(event.target)) {
                setOpen(false);
            }
        }

        document.addEventListener("pointerdown", closeOutside);

        return () => document.removeEventListener("pointerdown", closeOutside);
    }, [open]);

    return (
        <div
            className="common-nav-wrap"
            ref={root}
            onKeyDown={(event) => {
                if (event.key === "Escape" && open) {
                    event.preventDefault();
                    setOpen(false);
                    trigger.current?.focus();
                }
            }}
        >
            <div className="common-nav-inner">
                <button
                    type="button"
                    className="button-common-nav"
                    ref={trigger}
                    aria-label={open ? "전체 메뉴 닫기" : "전체 메뉴 열기"}
                    aria-expanded={open}
                    aria-controls="nav-common"
                    onClick={() => setOpen(!open)}
                >
                    <span className="bar-inner" aria-hidden="true">
                        <span className="bar" />
                        <span className="bar" />
                        <span className="bar" />
                    </span>
                </button>
                <nav id="nav-common" className="nav-common-wrap" aria-label="전체 메뉴" hidden={!open}>
                    <div className="nav-common-account">
                        {email ? (
                            <span>{email}</span>
                        ) : (
                            <Link href="/sign/login" onClick={() => setOpen(false)}>
                                로그인
                            </Link>
                        )}
                    </div>
                    <ul className="nav-common-list-depth1">
                        {shortcuts.map(({ label, href, Icon }) => (
                            <li key={href} className="nav-common-item-depth1">
                                <Link href={href} className="nav-common-link-depth1" onClick={() => setOpen(false)}>
                                    <Icon aria-hidden="true" />
                                    <span className="text">{label}</span>
                                </Link>
                            </li>
                        ))}
                        {groups.map(({ id, label, items }) => (
                            <li key={id} className="nav-common-item-depth1">
                                <h2>{label}</h2>
                                <ul className="nav-common-list-depth2">
                                    {items.map(({ label, href, Icon }) => {
                                        const external = href?.startsWith("https://");
                                        const icon =
                                            typeof Icon === "string" ? (
                                                <Image
                                                    className="nav-common-brand-icon"
                                                    src={`/images/brands/${Icon}`}
                                                    width={17}
                                                    height={17}
                                                    alt=""
                                                    unoptimized
                                                />
                                            ) : (
                                                <Icon aria-hidden="true" />
                                            );

                                        return (
                                            <li key={label} className="nav-common-item-depth2">
                                                {href ? (
                                                    <Link
                                                        className="nav-common-link-depth2"
                                                        href={href}
                                                        target={external ? "_blank" : undefined}
                                                        rel={external ? "noopener noreferrer" : undefined}
                                                        onClick={() => setOpen(false)}
                                                    >
                                                        {icon}
                                                        <span className="text">{label}</span>
                                                    </Link>
                                                ) : (
                                                    <span className="nav-common-link-depth2" aria-disabled="true">
                                                        {icon}
                                                        <span className="text">{label}</span>
                                                    </span>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </div>
    );
}
