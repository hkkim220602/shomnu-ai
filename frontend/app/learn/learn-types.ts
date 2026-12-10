import type { ReactNode } from "react";

/**
 * 학습내용 본문 섹션
 * - level 2: 목차 1단계 / level 3: 목차 2단계(들여쓰기)
 */
export type LearnSection = {
    id: string;
    title: string;
    level: 2 | 3;
    content: ReactNode;
};

/**
 * 학습내용 노트 한 편
 */
export type LearnNote = {
    slug: string;
    category: string;
    title: string;
    date: string;
    summary: string;
    sections: readonly LearnSection[];
};
