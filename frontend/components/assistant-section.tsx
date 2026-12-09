"use client";

import { ArrowDownRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Chat } from "@/components/chat";
import { useSession } from "@/stores/session-store";

// 로그인 여부에 따라 챗봇 또는 로그인 안내 표시
export function AssistantSection() {
    const router = useRouter();
    const { session, setSession } = useSession();

    // 로그아웃 처리
    function handleLogout() {
        setSession(null);
        router.push("/");
    }

    return (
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
    );
}
