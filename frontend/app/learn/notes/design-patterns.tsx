import type { LearnNote } from "@/app/learn/learn-types";

const patternGroups = [
    {
        id: "creational",
        title: "생성 패턴 (Creational Patterns)",
        question: "객체를 어떻게 생성할 것인가?",
        patterns: [
            [0, "Abstract Factory", "추상 팩토리", "관련 객체군 생성"],
            [1, "Builder", "빌더", "단계별 객체 조립"],
            [2, "Factory Method", "팩토리 메서드", "객체 생성 위임"],
            [3, "Prototype", "프로토타입", "기존 객체 복제"],
            [4, "Singleton", "싱글톤", "단일 인스턴스 보장"],
        ],
    },
    {
        id: "structural",
        title: "구조 패턴 (Structural Patterns)",
        question: "객체와 클래스를 어떻게 연결할 것인가?",
        patterns: [
            [5, "Adapter", "어댑터", "인터페이스 변환"],
            [6, "Bridge", "브리지", "추상화와 구현 분리"],
            [7, "Composite", "컴포지트", "객체의 트리 구조"],
            [8, "Decorator", "데코레이터", "동적인 기능 추가"],
            [9, "Facade", "퍼사드", "복잡한 시스템 단순화"],
            [10, "Flyweight", "플라이웨이트", "공통 데이터 공유"],
            [11, "Proxy", "프록시", "대리 객체를 통한 접근 제어"],
        ],
    },
    {
        id: "behavioral",
        title: "행동 패턴 (Behavioral Patterns)",
        question: "객체들이 어떻게 행동하고 소통할 것인가?",
        patterns: [
            [12, "Chain of Responsibility", "책임 연쇄", "요청과 책임 전달"],
            [13, "Command", "커맨드", "명령의 객체화"],
            [14, "Interpreter", "인터프리터", "문법 및 표현식 해석"],
            [15, "Iterator", "이터레이터", "순차적 요소 접근"],
            [16, "Mediator", "미디에이터", "객체 간 상호작용 중재"],
            [17, "Memento", "메멘토", "상태 저장 및 복원"],
            [18, "Observer", "옵저버", "상태 변경 알림"],
            [19, "State", "스테이트", "상태에 따른 행동 변경"],
            [20, "Strategy", "스트래티지", "알고리즘 교체"],
            [21, "Template Method", "템플릿 메서드", "실행 절차의 틀 정의"],
            [22, "Visitor", "비지터", "기존 객체에 새로운 작업 추가"],
        ],
    },
] as const;

export const designPatternsNote: LearnNote = {
    slug: "design-patterns",
    category: "소프트웨어 설계",
    title: "GoF Design Patterns",
    date: "2026-12-11",
    summary: "GoF 디자인 패턴 23가지의 분류와 핵심 개념",
    sections: [
        {
            id: "overview",
            title: "GoF 디자인 패턴 23가지",
            level: 2,
            content: (
                <p>
                    GoF의 원서 <cite>Design Patterns: Elements of Reusable Object-Oriented Software</cite>의 패턴을
                    생성, 구조, 행동 순서로 정리했습니다. 각 분류의 패턴은 영문 명칭의 알파벳 순서로 살펴봅니다.
                </p>
            ),
        },
        ...patternGroups.map(({ id, title, question, patterns }) => ({
            id,
            title: `${title} · ${patterns.length}가지`,
            level: 2 as const,
            content: (
                <>
                    <p>{question}</p>
                    <div className="overflow-x-auto">
                        <table aria-labelledby={id}>
                            <thead>
                                <tr>
                                    <th scope="col">번호</th>
                                    <th scope="col">영문 명칭</th>
                                    <th scope="col">한글 명칭</th>
                                    <th scope="col">핵심 개념</th>
                                </tr>
                            </thead>
                            <tbody>
                                {patterns.map(([number, name, koreanName, concept]) => (
                                    <tr key={number}>
                                        <td>{number}</td>
                                        <th scope="row">{name}</th>
                                        <td>{koreanName}</td>
                                        <td>{concept}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            ),
        })),
    ],
};
