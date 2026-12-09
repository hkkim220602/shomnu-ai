import { Bot, GraduationCap, LayoutGrid, Moon, Ship, Sun } from "lucide-react";
import { MainNav } from "@/components/layout/main-nav/MainNav";

type MainHeaderProps = {
    email?: string;
    onLogout: () => void;
    isTitanicPage: boolean;
    dark: boolean;
    onToggleTheme: () => void;
};

const navigation = [
    { label: "타이타닉", href: "/titanic", Icon: Ship },
    { label: "강의실", href: "#classroom", Icon: GraduationCap },
    { label: "AI 에이전트", href: "#assistant", Icon: Bot },
    { label: "프로젝트", href: "#projects", Icon: LayoutGrid },
];

export function MainHeader({ email, onLogout, isTitanicPage, dark, onToggleTheme }: MainHeaderProps) {
    const ThemeIcon = dark ? Sun : Moon;

    return (
        <header className="main-header-wrap">
            <div className="main-header-inner">
                <div className="main-header-content">
                    <div className="main-header-left">
                        <MainNav email={email} />
                        <a className="main-header-brand" href="/">
                            <img
                                src={dark ? "/images/logo-shomnu-dark.png" : "/images/logo-shomnu.png"}
                                alt="SHOMNU"
                                width={1823}
                                height={530}
                            />
                        </a>
                        <span className="main-header-tagline">가상과 현실을 넘나드는 생활형 플랫폼</span>
                        {/* <nav className="main-header-top-nav" aria-label="주 메뉴">
                        {navigation.map(({ label, href, Icon }) => (
                            <a
                                key={href}
                                href={href.startsWith("#") ? "/" + href : href}
                                aria-current={isTitanicPage && href === "/titanic" ? "page" : undefined}
                            >
                                <Icon aria-hidden="true" />
                                {label}
                            </a>
                        ))}
                    </nav> */}
                    </div>
                    <div className="main-header-right">
                        {email !== undefined ? (
                            <button type="button" onClick={onLogout} title={email}>
                                로그아웃
                            </button>
                        ) : (
                            <a href="/sign/login">로그인</a>
                        )}
                        <button type="button" aria-label="다크 모드" aria-pressed={dark} onClick={onToggleTheme}>
                            <ThemeIcon aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
