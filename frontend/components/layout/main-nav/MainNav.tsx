import { useEffect, useRef, useState } from "react";
import {
    BookOpen,
    Bot,
    Boxes,
    Cloud,
    Database,
    FolderKanban,
    GitFork,
    GraduationCap,
    House,
    LayoutGrid,
    ListChecks,
    NotebookPen,
    Orbit,
    Presentation,
    Server,
    Ship,
    Smile,
    Sparkles,
    Sun,
    Triangle,
    Workflow,
    Zap,
} from "lucide-react";

const shortcuts = [
    { label: "홈", href: "/#home", Icon: House },
    { label: "타이타닉", href: "/titanic", Icon: Ship },
    { label: "AI 에이전트", href: "/#assistant", Icon: Bot },
    { label: "프로젝트", href: "/#projects", Icon: LayoutGrid },
];

const groups = [
    {
        id: "classroom",
        label: "강의실",
        items: [
            { label: "AI 쇼룸", href: "#projects", Icon: Bot },
            { label: "에이전트", href: "#assistant", Icon: Bot },
            { label: "활동기록", href: null, Icon: NotebookPen },
            { label: "강의노트", href: null, Icon: BookOpen },
            { label: "기술문답", href: null, Icon: ListChecks },
            { label: "프로젝트", href: "#projects", Icon: FolderKanban },
            { label: "슬라이드", href: null, Icon: Presentation },
            { label: "기업정보", href: null, Icon: GraduationCap },
        ],
    },
    {
        id: "ai",
        label: "AI 도구",
        items: [
            { label: "ChatGPT", href: "https://chatgpt.com/", Icon: Orbit },
            { label: "Claude", href: "https://claude.ai/", Icon: Sun },
            { label: "Gemini", href: "https://gemini.google.com/", Icon: Sparkles },
            { label: "Grok", href: "https://grok.com/", Icon: Zap },
            { label: "Hugging Face", href: "https://huggingface.co/", Icon: Smile },
            { label: "Higgsfield", href: "https://higgsfield.ai/", Icon: Workflow },
            { label: "Ollama", href: "https://ollama.com/", Icon: Bot },
        ],
    },
    {
        id: "development",
        label: "개발 도구",
        items: [
            { label: "GitHub", href: "https://github.com/", Icon: GitFork },
            { label: "Cloudflare", href: "https://www.cloudflare.com/", Icon: Cloud },
            { label: "Vercel", href: "https://vercel.com/", Icon: Triangle },
            { label: "Neon", href: "https://neon.com/", Icon: Database },
            { label: "Docker", href: "https://www.docker.com/", Icon: Ship },
            { label: "Kubernetes", href: "https://kubernetes.io/", Icon: Boxes },
            { label: "AWS", href: "https://aws.amazon.com/", Icon: Server },
        ],
    },
] as const;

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
                            <a href="/#/login" onClick={() => setOpen(false)}>
                                로그인
                            </a>
                        )}
                    </div>
                    <ul className="nav-common-list-depth1">
                        {shortcuts.map(({ label, href, Icon }) => (
                            <li key={href} className="nav-common-item-depth1">
                                <a href={href} className="nav-common-link-depth1" onClick={() => setOpen(false)}>
                                    <Icon aria-hidden="true" />
                                    <span className="text">{label}</span>
                                </a>
                            </li>
                        ))}
                        {groups.map(({ id, label, items }) => (
                            <li key={id} className="nav-common-item-depth1">
                                <h2>{label}</h2>
                                <ul className="nav-common-list-depth2">
                                    {items.map(({ label, href, Icon }) => {
                                        const external = href?.startsWith("https://");

                                        return (
                                            <li key={label} className="nav-common-item-depth2">
                                                {href ? (
                                                    <a
                                                        className="nav-common-link-depth2"
                                                        href={external ? href : "/" + href}
                                                        target={external ? "_blank" : undefined}
                                                        rel={external ? "noopener noreferrer" : undefined}
                                                        onClick={() => setOpen(false)}
                                                    >
                                                        <Icon aria-hidden="true" />
                                                        <span className="text">{label}</span>
                                                    </a>
                                                ) : (
                                                    <span className="nav-common-link-depth2" aria-disabled="true">
                                                        <Icon aria-hidden="true" />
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
