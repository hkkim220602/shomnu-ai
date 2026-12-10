import { LearnArticle } from "@/app/learn/LearnArticle";
import { LearnSidebar } from "@/app/learn/LearnSidebar";
import type { LearnNote } from "@/app/learn/learn-types";

/**
 * 학습내용 화면: 좌측 분류 메뉴 + 우측 본문
 */
export function Learn({ note }: { note: LearnNote }) {
    return (
        <div className="learn">
            <LearnSidebar currentSlug={note.slug} />
            <LearnArticle note={note} />
        </div>
    );
}
