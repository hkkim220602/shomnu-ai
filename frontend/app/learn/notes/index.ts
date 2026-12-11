import type { LearnNote } from "@/app/learn/learn-types";
import { designPatternsNote } from "@/app/learn/notes/design-patterns";
import { monolithMsaNote } from "@/app/learn/notes/monolith-msa";
import { nextjsAppRouterNote } from "@/app/learn/notes/nextjs-app-router";

/**
 * 학습내용 노트 목록
 * - 새 노트는 notes 폴더에 tsx 파일로 작성한 뒤 여기에 추가한다.
 * - 첫 번째 노트가 /learn 기본 페이지로 열린다.
 */
export const learnNotes: readonly LearnNote[] = [monolithMsaNote, nextjsAppRouterNote, designPatternsNote];

export function findLearnNote(slug: string) {
    return learnNotes.find((note) => note.slug === slug);
}

/**
 * 분류별 노트 묶음 (등록 순서 유지)
 */
export function groupLearnNotes() {
    const groups = new Map<string, LearnNote[]>();

    for (const note of learnNotes) {
        groups.set(note.category, [...(groups.get(note.category) ?? []), note]);
    }

    return [...groups].map(([category, notes]) => ({ category, notes }));
}
