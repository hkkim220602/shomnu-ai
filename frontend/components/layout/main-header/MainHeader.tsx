"use client";

import { Moon, Search, Sun } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MainNav } from "@/components/layout/main-nav/MainNav";
import logo from "@/public/images/logo/logo-shomnu.png";
import logoDark from "@/public/images/logo/logo-shomnu-dark.png";
import { useSession } from "@/stores/session-store";
import { useTheme } from "@/stores/theme-store";

export function MainHeader() {
    const router = useRouter();
    const { session, setSession } = useSession();
    const { dark, toggleTheme } = useTheme();
    const email = session?.email;
    const ThemeIcon = dark ? Sun : Moon;

    // 로그아웃 처리
    function handleLogout() {
        setSession(null);
        router.push("/");
    }

    return (
        <header className="main-header-wrap">
            <div className="main-header-inner">
                <div className="main-header-content">
                    <div className="main-header-line">
                        <div className="main-header-left">
                            <MainNav email={email} />
                            <Link className="main-header-brand" href="/">
                                <Image src={dark ? logoDark : logo} alt="SHOMNU" sizes="148px" preload />
                            </Link>
                            <span className="main-header-tagline">가상과 현실을 넘나드는 생활형 플랫폼</span>
                        </div>
                        <div className="main-header-right">
                            {email !== undefined ? (
                                <button type="button" onClick={handleLogout} title={email}>
                                    로그아웃
                                </button>
                            ) : (
                                <Link href="/sign/login">로그인</Link>
                            )}
                            <button type="button" aria-label="다크 모드" aria-pressed={dark} onClick={toggleTheme}>
                                <ThemeIcon aria-hidden="true" />
                            </button>
                        </div>
                    </div>
                    <div className="main-header-line">
                        <form className="main-header-search" role="search" onSubmit={(event) => event.preventDefault()}>
                            <label className="main-header-search-label" htmlFor="main-header-search">
                                검색어
                            </label>
                            <input
                                id="main-header-search"
                                className="main-header-search-input"
                                name="q"
                                type="search"
                                placeholder="강의, 프로젝트, AI 도구를 검색해 보세요"
                                autoComplete="off"
                            />
                            <button className="main-header-search-button" type="submit">
                                <Search aria-hidden="true" />
                                <span>검색</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </header>
    );
}
