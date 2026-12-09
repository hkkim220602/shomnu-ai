"use client";

import {
    ArrowDownRight,
    ArrowUp,
    ArrowUpRight,
    BookOpen,
    BriefcaseBusiness,
    ChartNoAxesCombined,
    Factory,
    GraduationCap,
    MessagesSquare,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Chat } from "@/components/chat";
import { useSession } from "@/stores/session-store";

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

export default function HomePage() {
    const router = useRouter();
    const { session, setSession } = useSession();

    // 로그아웃 처리
    function handleLogout() {
        setSession(null);
        router.push("/");
    }

    return (
        <>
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
                    <Chat userEmail={session.email} onLogout={handleLogout} />
                ) : (
                    <Link href="/sign/login">
                        로그인하고 시작하기 <ArrowDownRight aria-hidden="true" />
                    </Link>
                )}
            </section>
        </>
    );
}
