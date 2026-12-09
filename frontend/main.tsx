import {
    ArrowDownRight,
    ArrowUp,
    ArrowUpRight,
    Ship,
    BookOpen,
    Bot,
    BriefcaseBusiness,
    ChartNoAxesCombined,
    Factory,
    GraduationCap,
    House,
    LayoutGrid,
    MessagesSquare,
    Moon,
    Sparkles,
    Sun,
} from "lucide-react";
import { useEffect, useState, useSyncExternalStore, type MouseEvent } from "react";
import { createRoot } from "react-dom/client";
import { Chat } from "./Chat";
import { Titanic } from "./app/data-analysis/Titanic";
import { LoginForm } from "@/components/login-form";
import { MainNav } from "@/components/layout/main-nav/MainNav";
import "./styles/tailwind.css";
import "shomnu-global.css";

type AuthSession = {
    email: string;
    accessToken: string;
};

type HomePageProps = {
    session: AuthSession | null;
    onLogout: () => void;
    isTitanicPage: boolean;
};

const navigation = [
    { label: "홈", href: "#home", Icon: House },
    { label: "타이타닉", href: "/titanic", Icon: Ship },
    { label: "강의실", href: "#classroom", Icon: GraduationCap },
    { label: "AI 에이전트", href: "#assistant", Icon: Bot },
    { label: "프로젝트", href: "#projects", Icon: LayoutGrid },
];

const projects = [
    {
        id: "education",
        title: "AI 교육",
        description: "직장인을 위한 생성형 AI 실무",
        stack: "무료 공개강의 · YouTube 공개 예정",
        Icon: GraduationCap,
    },
    {
        id: "career",
        title: "AI Career Agent",
        description: "고용24 AI 취업지원",
        stack: "Open API × RAG × Agent",
        Icon: BriefcaseBusiness,
    },
    {
        id: "voc",
        title: "AI VOC Agent",
        description: "고객·영업 데이터 분석",
        stack: "VOC × RAG × Sales Agent",
        Icon: MessagesSquare,
    },
    {
        id: "investment",
        title: "AI Investment Lab",
        description: "금융데이터 분석·백테스팅",
        stack: "Data × Agent × Backtesting",
        Icon: ChartNoAxesCombined,
    },
    {
        id: "factory",
        title: "AI Smart Factory",
        description: "MES 기반 생산·품질 분석",
        stack: "MES × ML × RAG × Agent",
        Icon: Factory,
    },
    {
        id: "coach",
        title: "AI Learning Coach",
        description: "기업 맞춤형 AI 교육",
        stack: "Private LLM × RAG × HRD",
        Icon: BookOpen,
    },
];

function subscribeToLocation(onChange: () => void) {
    window.addEventListener("hashchange", onChange);
    window.addEventListener("popstate", onChange);

    return () => {
        window.removeEventListener("hashchange", onChange);
        window.removeEventListener("popstate", onChange);
    };
}

function navigate(path: string) {
    window.history.pushState(null, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
}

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

    if (!link || link.target || link.origin !== window.location.origin || link.pathname === window.location.pathname) {
        return;
    }

    event.preventDefault();
    navigate(link.pathname + link.search + link.hash);
}

function HomePage({ session, onLogout, isTitanicPage }: HomePageProps) {
    const [dark, setDark] = useState(false);
    const ThemeIcon = dark ? Sun : Moon;

    useEffect(() => {
        if (isTitanicPage) {
            window.scrollTo(0, 0);
        } else {
            document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
        }
    }, [isTitanicPage]);

    return (
        <div className="dashboard" id="home" data-theme={dark ? "dark" : "light"} onClick={handlePageLink}>
            <header className="dashboard-header">
                <MainNav email={session?.email} />
                <a className="dashboard-brand" href="/#home">
                    <Sparkles aria-hidden="true" />
                    SHOMNU
                </a>
                <span className="dashboard-tagline">실전 프로젝트로 배우는 AI 강의실</span>
                <nav className="dashboard-top-nav" aria-label="주 메뉴">
                    {navigation.slice(1).map(({ label, href, Icon }) => (
                        <a
                            key={href}
                            href={href.startsWith("#") ? "/" + href : href}
                            aria-current={isTitanicPage && href === "/titanic" ? "page" : undefined}
                        >
                            <Icon aria-hidden="true" />
                            {label}
                        </a>
                    ))}
                </nav>
                <div className="dashboard-actions">
                    {session ? (
                        <button type="button" onClick={onLogout} title={session.email}>
                            로그아웃
                        </button>
                    ) : (
                        <a href="/#/login">로그인</a>
                    )}
                    <button type="button" aria-label="다크 모드" aria-pressed={dark} onClick={() => setDark(!dark)}>
                        <ThemeIcon aria-hidden="true" />
                    </button>
                </div>
            </header>

            {isTitanicPage ? (
                <main className="dashboard-content" aria-label="타이타닉">
                    <Titanic />
                </main>
            ) : (
                <main className="dashboard-content" id="classroom">
                    <section className="dashboard-hero" aria-labelledby="hero-title">
                        <div className="dashboard-hero-art dashboard-hero-art-left" aria-hidden="true" />
                        <div className="dashboard-hero-copy">
                            <h1 id="hero-title">
                                내비서 <span>AI 에이전트</span>
                            </h1>
                            <p>내 일에 맞게, AI를 재단하다.</p>
                            <a href="#projects">
                                프로젝트 바로가기 <ArrowUpRight aria-hidden="true" />
                            </a>
                        </div>
                        <div className="dashboard-hero-art dashboard-hero-art-right" aria-hidden="true" />
                    </section>

                    <div className="dashboard-back">
                        <a href="#home">
                            맨 위로 <ArrowUp aria-hidden="true" />
                        </a>
                    </div>

                    <section id="projects" aria-labelledby="projects-title">
                        <h2 id="projects-title">강의 데모 프로젝트</h2>
                        <div className="dashboard-projects">
                            {projects.map(({ id, title, description, stack, Icon }) => (
                                <article className="dashboard-card" id={id} key={id}>
                                    <div className="dashboard-card-art" aria-hidden="true" />
                                    <div className="dashboard-card-copy">
                                        <Icon aria-hidden="true" />
                                        <div>
                                            <h3>{title}</h3>
                                            <p>{description}</p>
                                            <p>{stack}</p>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section className="dashboard-assistant" id="assistant" aria-labelledby="assistant-title">
                        <h2 id="assistant-title">내비서 AI 에이전트</h2>
                        {session ? (
                            <Chat userEmail={session.email} onLogout={onLogout} />
                        ) : (
                            <a href="#/login">
                                로그인하고 시작하기 <ArrowDownRight aria-hidden="true" />
                            </a>
                        )}
                    </section>
                </main>
            )}
        </div>
    );
}

// 애플리케이션
function App() {
    // 인증 세션 상태 관리
    const [session, setSession] = useState<AuthSession | null>(null);

    // 로그인 페이지 여부 확인
    const location = useSyncExternalStore(subscribeToLocation, () => window.location.pathname + window.location.hash);
    const isLoginPage = location === "/#/login";

    // 로그인 처리
    function handleLogin(authSession: AuthSession) {
        setSession(authSession);
        navigate("/#/");
    }

    // 로그아웃 처리
    function handleLogout() {
        setSession(null);
        navigate("/#/");
    }

    // 로그인하지 않은 상태에서 로그인 페이지 접근
    if (!session && isLoginPage) {
        return (
            <main className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
                <div className="w-full max-w-sm">
                    <LoginForm onLogin={handleLogin} />
                </div>
            </main>
        );
    }

    // 메인 페이지 렌더링
    return <HomePage session={session} onLogout={handleLogout} isTitanicPage={location === "/titanic"} />;
}

// React 애플리케이션 실행
createRoot(document.getElementById("root")!).render(<App />);
