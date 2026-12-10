import { redirect } from "next/navigation";
import { learnNotes } from "@/app/learn/notes";

// 학습내용 첫 화면은 첫 번째 노트로 이동
export default function LearnPage() {
    redirect(`/learn/${learnNotes[0].slug}`);
}
