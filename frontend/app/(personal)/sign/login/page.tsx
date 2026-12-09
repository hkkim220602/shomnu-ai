"use client";

import { useRouter } from "next/navigation";
import { LoginForm } from "@/components/login-form";
import { useSession, type AuthSession } from "@/components/session-provider";

export default function LoginPage() {
    const router = useRouter();
    const { setSession } = useSession();

    // 로그인 처리
    function handleLogin(authSession: AuthSession) {
        setSession(authSession);
        router.push("/");
    }

    return (
        <main className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
            <div className="w-full max-w-sm">
                <LoginForm onLogin={handleLogin} />
            </div>
        </main>
    );
}
