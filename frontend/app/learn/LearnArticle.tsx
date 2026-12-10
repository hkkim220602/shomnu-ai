import { ArrowRight, List } from "lucide-react";
import type { LearnNote } from "@/app/learn/learn-types";

export function LearnArticle({ note }: { note: LearnNote }) {
    return (
        <article className="learn-article" aria-labelledby="learn-title">
            <header className="learn-article-header">
                <p>{note.category}</p>
                <h1 id="learn-title">{note.title}</h1>
                <time dateTime={note.date}>{note.date}</time>
            </header>

            <nav className="learn-toc" aria-labelledby="learn-toc-title">
                <div className="learn-toc-header">
                    <strong id="learn-toc-title">목차</strong>
                    <List aria-hidden="true" />
                </div>
                <ol>
                    {note.sections.map(({ id, title, level }) => (
                        <li key={id} className={level === 3 ? "learn-toc-sub" : undefined}>
                            <a href={`#${id}`}>
                                <span>{title}</span>
                                <ArrowRight aria-hidden="true" />
                            </a>
                        </li>
                    ))}
                </ol>
            </nav>

            <div className="learn-article-body">
                {note.sections.map(({ id, title, level, content }) => {
                    const Heading = level === 2 ? "h2" : "h3";

                    return (
                        <section key={id} aria-labelledby={id}>
                            <Heading id={id}>{title}</Heading>
                            {content}
                        </section>
                    );
                })}
            </div>
        </article>
    );
}
