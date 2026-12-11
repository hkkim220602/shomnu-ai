"use client";

import { ArrowLeft, Ship } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export type PassengerDataset = "train" | "test" | "survivors";

type Passenger = {
    passenger_id: number;
    survived: number | null;
    pclass: number;
    name: string;
    gender: string;
    age: number | null;
    sib_sp: number;
    parch: number;
    ticket: string;
    fare: number | null;
    cabin: string | null;
    embarked: string | null;
};

type TitanicPassengerList = {
    dataset: PassengerDataset;
    count: number;
    passengers: Passenger[];
};

const datasetTitles: Record<PassengerDataset, string> = {
    train: "학습 데이터 승객",
    test: "테스트 데이터 승객",
    survivors: "학습 데이터 생존자",
};

function isPassenger(value: unknown): value is Passenger {
    if (typeof value !== "object" || value === null) return false;

    const { passenger_id, pclass, name } = value as Partial<Record<keyof Passenger, unknown>>;

    return typeof passenger_id === "number" && typeof pclass === "number" && typeof name === "string";
}

function isPassengerList(value: unknown, dataset: PassengerDataset): value is TitanicPassengerList {
    if (typeof value !== "object" || value === null) return false;

    const list = value as Partial<Record<keyof TitanicPassengerList, unknown>>;

    return (
        list.dataset === dataset &&
        Array.isArray(list.passengers) &&
        list.count === list.passengers.length &&
        list.passengers.every(isPassenger)
    );
}

export function TitanicPassengers({ dataset }: { readonly dataset: PassengerDataset }) {
    const [list, setList] = useState<TitanicPassengerList | "failed" | null>(null);
    const title = datasetTitles[dataset];

    useEffect(() => {
        const controller = new AbortController();

        async function loadPassengers() {
            try {
                const response = await fetch(`/api/titanic/passengers/${dataset}`, { signal: controller.signal });
                const data: unknown = response.ok ? await response.json() : null;

                if (!controller.signal.aborted) setList(isPassengerList(data, dataset) ? data : "failed");
            } catch {
                if (!controller.signal.aborted) setList("failed");
            }
        }

        void loadPassengers();

        return () => controller.abort();
    }, [dataset]);

    return (
        <article className="titanic" aria-labelledby="titanic-passengers-title">
            <section className="titanic-dashboard">
                <header className="titanic-header">
                    <Ship aria-hidden="true" />
                    <div>
                        <h1 id="titanic-passengers-title">{title}</h1>
                        <p>Titanic · {dataset === "test" ? "test.csv" : "train.csv"}</p>
                    </div>
                    <span>{list && list !== "failed" ? `${list.count.toLocaleString("ko-KR")}명` : "—"}</span>
                </header>

                <Link className="titanic-back" href="/titanic">
                    <ArrowLeft aria-hidden="true" />
                    타이타닉 생존자 예측으로 돌아가기
                </Link>

                {list === null && <p role="status">승객 목록을 불러오는 중…</p>}
                {list === "failed" && <p role="alert">승객 목록을 불러오지 못했습니다.</p>}
                {list && list !== "failed" && (
                    <div className="titanic-table" tabIndex={0} role="region" aria-label={`${title} 목록`}>
                        <table>
                            <thead>
                                <tr>
                                    <th scope="col">승객 ID</th>
                                    <th scope="col">생존</th>
                                    <th scope="col">등급</th>
                                    <th scope="col">이름</th>
                                    <th scope="col">성별</th>
                                    <th scope="col">나이</th>
                                    <th scope="col">형제·배우자</th>
                                    <th scope="col">부모·자녀</th>
                                    <th scope="col">티켓</th>
                                    <th scope="col">운임</th>
                                    <th scope="col">객실</th>
                                    <th scope="col">탑승항</th>
                                </tr>
                            </thead>
                            <tbody />
                        </table>
                    </div>
                )}
            </section>
        </article>
    );
}
