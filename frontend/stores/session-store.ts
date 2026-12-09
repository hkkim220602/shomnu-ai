import { create } from "zustand";

export type AuthSession = {
    email: string;
    accessToken: string;
};

type SessionState = {
    session: AuthSession | null;
    setSession: (session: AuthSession | null) => void;
};

// 페이지 이동 간 인증 세션 상태 유지 (메모리 전용, 새로고침 시 초기화)
export const useSession = create<SessionState>()((set) => ({
    session: null,
    setSession: (session) => set({ session }),
}));
