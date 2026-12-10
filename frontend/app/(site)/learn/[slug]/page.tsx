import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Learn } from "@/app/learn/Learn";
import { findLearnNote, learnNotes } from "@/app/learn/notes";

type LearnNotePageProps = {
    params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
    return learnNotes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: LearnNotePageProps): Promise<Metadata> {
    const note = findLearnNote((await params).slug);

    return { title: note ? `${note.title} | 학습내용 | SHOMNU` : "학습내용 | SHOMNU" };
}

export default async function LearnNotePage({ params }: LearnNotePageProps) {
    const note = findLearnNote((await params).slug);

    if (!note) notFound();

    return <Learn note={note} />;
}
