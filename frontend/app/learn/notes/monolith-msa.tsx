import type { LearnNote } from "@/app/learn/learn-types";

export const monolithMsaNote: LearnNote = {
    slug: "monolith-msa",
    category: "Architecture",
    title: "모놀리식 아키텍처 vs 마이크로 서비스 아키텍처",
    date: "2026-12-10",
    summary: "하나로 통합된 구조와 작은 서비스로 나눈 구조의 장단점과 차이점",
    sections: [
        {
            id: "monolith",
            title: "모놀리식 아키텍처란?",
            level: 2,
            content: (
                <>
                    <div className="learn-callout">
                        <p>
                            <strong>모놀리식 아키텍처(Monolithic Architecture, MA):</strong> 하나의 통합된 코드 베이스로
                            여러 비즈니스 기능을 수행하는 전통적인 아키텍처 스타일이다. 단일 애플리케이션 내에 서비스의
                            모든 로직이 들어가 있는 구조이다.
                        </p>
                    </div>
                    <p>
                        다양한 서비스들이 하나의 애플리케이션 안에 포함되어 있는 구조라고 생각하면 된다. 단일 DB와 단일
                        배포 단위를 사용한다.
                    </p>
                </>
            ),
        },
        {
            id: "monolith-pros",
            title: "모놀리식 아키텍처의 장점",
            level: 3,
            content: (
                <ul>
                    <li>개발 초기 구조가 단순해 빠르게 개발할 수 있다.</li>
                    <li>하나의 애플리케이션만 배포하면 되므로 배포가 간단하다.</li>
                    <li>모듈 간 호출이 함수 호출이라 성능 손실이 적고 테스트가 쉽다.</li>
                </ul>
            ),
        },
        {
            id: "monolith-cons",
            title: "모놀리식 아키텍처의 단점",
            level: 3,
            content: (
                <ul>
                    <li>코드가 커질수록 구조가 복잡해지고 수정 영향 범위를 파악하기 어렵다.</li>
                    <li>작은 변경에도 전체 애플리케이션을 다시 빌드·배포해야 한다.</li>
                    <li>특정 기능만 확장(Scale-out)할 수 없고 전체를 확장해야 한다.</li>
                </ul>
            ),
        },
        {
            id: "msa",
            title: "마이크로 서비스 아키텍처란?",
            level: 2,
            content: (
                <div className="learn-callout">
                    <p>
                        <strong>마이크로 서비스 아키텍처(Microservice Architecture, MSA):</strong> 애플리케이션을
                        독립적으로 배포 가능한 작은 서비스 단위로 나누고, 각 서비스가 API로 통신하는 구조이다.
                    </p>
                </div>
            ),
        },
        {
            id: "msa-pros",
            title: "마이크로 서비스 아키텍처의 장점",
            level: 3,
            content: (
                <ul>
                    <li>서비스별로 독립 배포가 가능해 변경 주기가 빠르다.</li>
                    <li>트래픽이 몰리는 서비스만 골라서 확장할 수 있다.</li>
                    <li>서비스마다 적합한 언어·DB를 선택할 수 있다.</li>
                </ul>
            ),
        },
        {
            id: "msa-cons",
            title: "마이크로 서비스 아키텍처의 단점",
            level: 3,
            content: (
                <ul>
                    <li>서비스 간 네트워크 통신으로 지연과 장애 지점이 늘어난다.</li>
                    <li>분산 트랜잭션과 데이터 일관성 관리가 어렵다.</li>
                    <li>배포·모니터링 등 운영 인프라 부담이 커진다.</li>
                </ul>
            ),
        },
        {
            id: "difference",
            title: "모놀리식 아키텍처와 마이크로 서비스 아키텍처의 차이점",
            level: 2,
            content: (
                <table>
                    <thead>
                        <tr>
                            <th scope="col">구분</th>
                            <th scope="col">모놀리식</th>
                            <th scope="col">마이크로 서비스</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row">배포 단위</th>
                            <td>애플리케이션 전체</td>
                            <td>서비스별 독립 배포</td>
                        </tr>
                        <tr>
                            <th scope="row">확장</th>
                            <td>전체 확장</td>
                            <td>필요한 서비스만 확장</td>
                        </tr>
                        <tr>
                            <th scope="row">데이터베이스</th>
                            <td>단일 DB</td>
                            <td>서비스별 DB</td>
                        </tr>
                    </tbody>
                </table>
            ),
        },
    ],
};
