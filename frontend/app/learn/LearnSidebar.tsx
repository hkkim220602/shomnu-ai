import Link from "next/link";
import { BookOpen, ChevronRight, FileText } from "lucide-react";
import { groupLearnNotes } from "@/app/learn/notes";

export function LearnSidebar({ currentSlug }: { currentSlug: string }) {
    const groups = groupLearnNotes();

    return (
        <aside className="learn-sidebar" aria-label="학습내용 메뉴">
            <div className="learn-sidebar-profile">
                <div className="learn-sidebar-icon">
                    <BookOpen aria-hidden="true" />
                </div>
                <strong>학습내용</strong>
            </div>

            <nav className="learn-sidebar-nav" aria-label="분류">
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
                                                <FileText aria-hidden="true" />
                                                <span>{title}</span>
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
