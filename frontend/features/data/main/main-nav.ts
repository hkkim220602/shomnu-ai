import {
    BookOpen,
    Bot,
    Boxes,
    Cloud,
    Code,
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

export const shortcuts = [
    { label: "홈", href: "/#home", Icon: House },
    { label: "타이타닉", href: "/titanic", Icon: Ship },
    { label: "AI 에이전트", href: "/#assistant", Icon: Bot },
    { label: "프로젝트", href: "/#projects", Icon: LayoutGrid },
];

export const groups = [
    {
        id: "classroom",
        label: "강의실",
        items: [
            { label: "AI 쇼룸", href: "/#projects", Icon: Bot },
            { label: "에이전트", href: "/#assistant", Icon: Bot },
            { label: "활동기록", href: null, Icon: NotebookPen },
            { label: "강의노트", href: null, Icon: BookOpen },
            { label: "기술문답", href: null, Icon: ListChecks },
            { label: "프로젝트", href: "/#projects", Icon: FolderKanban },
            { label: "슬라이드", href: null, Icon: Presentation },
            { label: "기업정보", href: null, Icon: GraduationCap },
        ],
    },
    {
        id: "data-analysis",
        label: "데이터 분석",
        items: [
            { label: "타이타닉", href: "/titanic", Icon: Ship },
            { label: "사주풀이", href: "/saju", Icon: Bot },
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
            { label: "Next.js", href: "https://nextjs.org/", Icon: Code },
        ],
    },
] as const;
