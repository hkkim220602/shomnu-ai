"use client";

import { Ship } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import titanicHero from "@/public/images/background/titanic-hero.png";

const steps = ["데이터 탐색", "전처리", "모델 학습", "생존 예측"];

type Submission = "idle" | "sending" | "failed" | { probability: number };

type TitanicStatistics = {
    count: number;
    test_count: number;
    train_survivor_count: number;
    train_survival_rate_percent: number | null;
};

function isCount(value: unknown): value is number {
    return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function isTitanicStatistics(value: unknown): value is TitanicStatistics {
    if (typeof value !== "object" || value === null) return false;

    const {
        count,
        test_count,
        train_survivor_count,
        train_survival_rate_percent: rate,
    } = value as Partial<Record<keyof TitanicStatistics, unknown>>;

    return (
        isCount(count) &&
        isCount(test_count) &&
        isCount(train_survivor_count) &&
        train_survivor_count <= count &&
        (count === 0 ? rate === null : typeof rate === "number" && rate >= 0 && rate <= 100)
    );
}

const algorithms = [
    { name: "Logistic Regression", accuracy: 79 },
    { name: "Decision Tree", accuracy: 77 },
    { name: "Random Forest", accuracy: 82 },
    { name: "KNN", accuracy: 75 },
];

export function Titanic() {
    const [submission, setSubmission] = useState<Submission>("idle");
    const [statistics, setStatistics] = useState<TitanicStatistics | "failed" | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        async function loadStatistics() {
            try {
                const response = await fetch("/api/titanic", { signal: controller.signal });
                const data: unknown = response.ok ? await response.json() : null;

                if (!controller.signal.aborted) setStatistics(isTitanicStatistics(data) ? data : "failed");
            } catch {
                if (!controller.signal.aborted) setStatistics("failed");
            }
        }

        void loadStatistics();

        return () => controller.abort();
    }, []);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const fields = new FormData(event.currentTarget);
        const age = fields.get("age");
        const payload = {
            sex: fields.get("sex"),
            age: typeof age === "string" && age.trim() ? Number(age) : null,
            passenger_class: Number(fields.get("passenger_class")),
        };

        setSubmission("sending");

        try {
            const response = await fetch("/api/titanic", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                setSubmission("failed");

                return;
            }

            const data: { survival_probability_percent?: unknown } | null = await response.json();
            const probability = data?.survival_probability_percent;

            setSubmission(
                typeof probability === "number" && probability >= 0 && probability <= 100 ? { probability } : "failed"
            );
        } catch {
            setSubmission("failed");
        }
    }

    return (
        <article className="titanic" aria-labelledby="titanic-title">
            <Image
                className="titanic-hero"
                src={titanicHero}
                alt="달빛 아래 북대서양을 항해하는 타이타닉"
                sizes="(max-width: 1650px) 100vw, 1600px"
                preload
            />

            <section className="titanic-dashboard" aria-labelledby="titanic-title">
                <header className="titanic-header">
                    <Ship aria-hidden="true" />
                    <div>
                        <h1 id="titanic-title">타이타닉 생존자 예측</h1>
                        <p>Titanic · Machine Learning Project</p>
                    </div>
                    <span>실습 프로젝트 01</span>
                </header>

                <ol className="titanic-steps">
                    {steps.map((step) => (
                        <li key={step}>{step}</li>
                    ))}
                </ol>

                <section className="titanic-stats" aria-label="데이터 통계">
                    {statistics === null && <p role="status">통계를 불러오는 중…</p>}
                    {statistics === "failed" && <p role="alert">통계를 불러오지 못했습니다.</p>}
                    {statistics && statistics !== "failed" && (
                        <dl className="titanic-stats-list">
                            <div>
                                <dt>학습 데이터 승객 수</dt>
                                <dd>
                                    <Link className="titanic-stats-link" href="/titanic/train">
                                        {statistics.count.toLocaleString("ko-KR")}명
                                    </Link>
                                </dd>
                            </div>
                            <div>
                                <dt>테스트 데이터 승객 수</dt>
                                <dd>
                                    <Link className="titanic-stats-link" href="/titanic/test">
                                        {statistics.test_count.toLocaleString("ko-KR")}명
                                    </Link>
                                </dd>
                            </div>
                            <div>
                                <dt>학습 데이터 생존자 수</dt>
                                <dd>
                                    <Link className="titanic-stats-link" href="/titanic/survivors">
                                        {statistics.train_survivor_count.toLocaleString("ko-KR")}명
                                    </Link>
                                </dd>
                            </div>
                            <div>
                                <dt>학습 데이터 생존율</dt>
                                <dd>
                                    {statistics.train_survival_rate_percent === null
                                        ? "집계할 학습 데이터 없음"
                                        : `${statistics.train_survival_rate_percent.toLocaleString("ko-KR")}%`}
                                </dd>
                            </div>
                        </dl>
                    )}
                </section>

                <div className="titanic-panels">
                    <section className="titanic-panel" aria-labelledby="titanic-algorithms">
                        <h2 id="titanic-algorithms">알고리즘 성능 비교</h2>
                        <p>정확도 · 예시 데이터</p>
                        <ul className="titanic-metrics">
                            {algorithms.map(({ name, accuracy }) => (
                                <li key={name}>
                                    <div>
                                        <span>{name}</span>
                                        <span>{accuracy}%</span>
                                    </div>
                                    <meter min={0} max={100} value={accuracy} aria-label={name} />
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="titanic-panel" aria-labelledby="titanic-prediction">
                        <h2 id="titanic-prediction">나의 생존 가능성 예측</h2>
                        <p>내가 타이타닉에 탑승했다면?</p>
                        <form className="titanic-fields" aria-labelledby="titanic-prediction" onSubmit={handleSubmit}>
                            <label>
                                성별
                                <select name="sex" defaultValue="female" required>
                                    <option value="female">여성</option>
                                    <option value="male">남성</option>
                                </select>
                            </label>
                            <label>
                                나이
                                <input name="age" type="number" min={0} max={120} defaultValue={25} required />
                            </label>
                            <label>
                                객실 등급
                                <select name="passenger_class" defaultValue="1" required>
                                    <option value="1">1등석</option>
                                    <option value="2">2등석</option>
                                    <option value="3">3등석</option>
                                </select>
                            </label>
                            <button type="submit" disabled={submission === "sending"}>
                                {submission === "sending" ? "전송 중…" : "입력값 전송하기"}
                            </button>
                            {submission === "failed" && <p role="alert">생존 가능성을 예측하지 못했습니다.</p>}
                        </form>
                        <div className="titanic-result" role="status">
                            <p>예측 생존율</p>
                            <strong>
                                {typeof submission === "object"
                                    ? `${submission.probability.toLocaleString("ko-KR")}%`
                                    : "—"}
                            </strong>
                        </div>
                    </section>
                </div>
            </section>
        </article>
    );
}
