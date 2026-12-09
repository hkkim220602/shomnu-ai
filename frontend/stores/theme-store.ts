import { create } from "zustand";

type ThemeState = {
    dark: boolean;
    toggleTheme: () => void;
};

// 다크 모드 상태 (메모리 전용, 새로고침 시 라이트 모드)
export const useTheme = create<ThemeState>()((set) => ({
    dark: false,
    toggleTheme: () => set((state) => ({ dark: !state.dark })),
}));
