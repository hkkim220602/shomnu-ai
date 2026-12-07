import { House, Search, User } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { Chat } from "./Chat";
import { LoginForm } from "@/components/login-form";
import "./styles/tailwind.css";
import "./styles/main-page.css";

// 인증 세션 타입
type AuthSession = {
    email: string;
    accessToken: string;
};

// HomePage Props 타입
type HomePageProps = {
    session: AuthSession | null;
    onLogout: () => void;
};

// URL Hash 변경 감지
function subscribeToLocation(onChange: () => void) {
    window.addEventListener("hashchange", onChange);

    return () => window.removeEventListener("hashchange", onChange);
}

// 메인 페이지
function HomePage({ session, onLogout }: HomePageProps) {
    // 로그인 상태 확인
    const loggedIn = session !== null;

    return (
        <div className="flex min-h-svh flex-col">
            <main className="mx-auto flex w-full max-w-[110rem] flex-1 flex-col gap-5 px-4 py-8 md:pr-[6%] md:pl-[12%]">
                <header className="grid grid-cols-2 items-center gap-3 md:grid-cols-[29fr_42fr_29fr] md:gap-0">
                    {/* 로고 */}
                    <a
                        href="#/"
                        aria-label="SHOMNU 홈"
                        className="order-1 inline-flex min-h-11 items-center gap-3 justify-self-start rounded-lg px-1 hover:bg-muted"
                    >
                        <House aria-hidden="true" className="size-7 shrink-0" />
                        <span>SHOMNU</span>
                    </a>

                    {/* 검색 */}
                    <label className="order-3 relative col-span-2 min-w-0 md:order-2 md:col-span-1">
                        <Search aria-hidden="true" className="absolute top-1/2 left-3 size-5 -translate-y-1/2" />

                        <input
                            type="search"
                            aria-label="검색"
                            placeholder="search"
                            className="h-11 w-full rounded-2xl border-2 border-foreground pr-3 pl-10"
                        />
                    </label>

                    {/* 로그인 및 로그아웃 */}
                    <div className="order-2 flex items-center gap-3 justify-self-end md:order-3 md:mr-2 md:gap-5">
                        <User aria-hidden="true" className="size-7 shrink-0" />

                        {loggedIn ? (
                            <>
                                {/* 로그인 사용자 이메일 */}
                                <span className="hidden text-sm md:inline">{session.email}</span>

                                {/* 로그아웃 버튼 */}
                                <button
                                    type="button"
                                    onClick={onLogout}
                                    className="inline-flex min-h-8 items-center justify-center rounded-lg border-2 border-foreground px-3 shadow-[2px_2px_0] shadow-foreground/30 hover:bg-muted md:px-5"
                                >
                                    로그아웃
                                </button>
                            </>
                        ) : (
                            <a
                                href="#/login"
                                className="inline-flex min-h-8 items-center justify-center rounded-lg border-2 border-foreground px-3 shadow-[2px_2px_0] shadow-foreground/30 hover:bg-muted md:px-5"
                            >
                                로그인
                            </a>
                        )}
                    </div>
                </header>

                {/* 메인 배너 */}
                <div aria-hidden="true" className="main-page-banner aspect-[9/1] min-h-16 border-2 border-foreground" />

                {/* 메인 콘텐츠 */}
                <div className="grid flex-1 gap-5 md:grid-cols-[2.15fr_1fr]">
                    <section className="min-h-48 border-2 border-foreground md:min-h-[26rem]">
                        {/* 로그인 상태에서만 Chat 표시 */}
                        {loggedIn && <Chat userEmail={session.email} onLogout={onLogout} />}
                        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                            <h4>Quiz 01 : 타이타닉에 승객은 총 몇명인가 ?</h4>
                            <button
                                type="button"
                                style={{
                                    background: "transparent",
                                    border: "1px solid currentColor",
                                    color: "inherit",
                                    padding: "4px 8px",
                                    whiteSpace: "nowrap",
                                    cursor: "pointer",
                                }}
                            >
                                정답 확인
                            </button>
                        </div>
                    </section>

                    <aside className="flex min-w-0 flex-col gap-5">
                        <fieldset className="min-h-32 border-2 border-foreground px-4 md:basis-[30%]">
                            <legend className="px-1">Group Name</legend>
                        </fieldset>

                        <div aria-hidden="true" className="min-h-24 flex-1 border-2 border-foreground" />
                    </aside>
                </div>
            </main>

            <footer aria-hidden="true" className="h-14 border-2 border-foreground" />
        </div>
    );
}

// 애플리케이션
function App() {
    // 인증 세션 상태 관리
    const [session, setSession] = useState<AuthSession | null>(null);

    // 로그인 페이지 여부 확인
    const isLoginPage = useSyncExternalStore(subscribeToLocation, () => window.location.hash === "#/login");

    // 로그인 처리
    function handleLogin(authSession: AuthSession) {
        setSession(authSession);
        window.location.hash = "#/";
    }

    // 로그아웃 처리
    function handleLogout() {
        setSession(null);
        window.location.hash = "#/";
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
    return <HomePage session={session} onLogout={handleLogout} />;
}

// React 애플리케이션 실행
createRoot(document.getElementById("root")!).render(<App />);
