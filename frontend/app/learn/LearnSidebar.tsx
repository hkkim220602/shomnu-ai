import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { groupLearnNotes, learnNotes } from "@/app/learn/notes";

export function LearnSidebar({ currentSlug }: { currentSlug: string }) {
    const groups = groupLearnNotes();

    return (
        <aside className="learn-sidebar" aria-label="학습내용 메뉴">
            <div className="learn-sidebar-profile">
                <strong>학습내용</strong>
                <span>강의에서 배운 내용 기록</span>
            </div>

            <p className="learn-sidebar-count">
                전체 <span>{learnNotes.length}</span>
            </p>

            <nav className="learn-sidebar-nav" aria-label="분류">
                <p className="learn-sidebar-title">분류 전체보기</p>
                <ul className="learn-sidebar-list">
                    {groups.map(({ category, notes }) => (
                        <li key={category}>
                            <details
                                className="learn-sidebar-category"
                                open={notes.some((note) => note.slug === currentSlug)}
                            >
                                <summary>
                                    <span>{category}</span>
                                    <ChevronRight aria-hidden="true" />
                                </summary>
                                <ul>
                                    {notes.map(({ slug, title }) => (
                                        <li key={slug}>
                                            <Link
                                                href={`/learn/${slug}`}
                                                aria-current={slug === currentSlug ? "page" : undefined}
                                            >
                                                {title}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </details>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}
