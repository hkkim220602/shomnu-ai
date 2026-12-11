import {
    BookOpen,
    Bot,
    FolderKanban,
    GraduationCap,
    House,
    LayoutGrid,
    ListChecks,
    NotebookPen,
    Presentation,
    Ship,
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
        id: "learning",
        label: "학습내용",
        items: [{ label: "디자인 패턴", href: "/learn/design-patterns", Icon: BookOpen }],
    },
    {
        id: "ai",
        label: "AI 도구",
        items: [
            { label: "ChatGPT", href: "https://chatgpt.com/", Icon: "chatgpt.svg" },
            { label: "Claude", href: "https://claude.ai/", Icon: "claude.svg" },
            { label: "Gemini", href: "https://gemini.google.com/", Icon: "gemini.svg" },
            { label: "Grok", href: "https://grok.com/", Icon: "grok.svg" },
            { label: "Hugging Face", href: "https://huggingface.co/", Icon: "huggingface.svg" },
            { label: "Higgsfield", href: "https://higgsfield.ai/", Icon: "higgsfield.png" },
            { label: "Ollama", href: "https://ollama.com/", Icon: "ollama.svg" },
            { label: "Tripo3D", href: "https://www.tripo3d.ai/", Icon: "tripo3d.png" },
        ],
    },
    {
        id: "development",
        label: "개발 도구",
        items: [
            { label: "GitHub", href: "https://github.com/", Icon: "github.svg" },
            { label: "Cloudflare", href: "https://www.cloudflare.com/", Icon: "cloudflare.svg" },
            { label: "Vercel", href: "https://vercel.com/", Icon: "vercel.svg" },
            { label: "Neon", href: "https://neon.com/", Icon: "neon.svg" },
            { label: "Supabase", href: "https://supabase.com/", Icon: "supabase.svg" },
            { label: "Docker", href: "https://www.docker.com/", Icon: "docker.svg" },
            { label: "Kubernetes", href: "https://kubernetes.io/", Icon: "kubernetes.svg" },
            { label: "AWS", href: "https://aws.amazon.com/", Icon: "aws.svg" },
            { label: "Next.js", href: "https://nextjs.org/", Icon: "nextjs.svg" },
        ],
    },
] as const;
