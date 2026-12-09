"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type AuthSession = {
    email: string;
    accessToken: string;
};

type SessionContextValue = {
    session: AuthSession | null;
    setSession: (session: AuthSession | null) => void;
};

const SessionContext = createContext<SessionContextValue | null>(null);

// 페이지 이동 간 인증 세션 상태 유지
export function SessionProvider({ children }: { children: ReactNode }) {
    const [session, setSession] = useState<AuthSession | null>(null);

    return <SessionContext value={{ session, setSession }}>{children}</SessionContext>;
}

export function useSession() {
    const context = useContext(SessionContext);

    if (!context) throw new Error("SessionProvider 안에서만 사용할 수 있습니다.");

    return context;
}
