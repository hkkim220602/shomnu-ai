@AGENTS.md

# 프론트엔드 표준 및 리팩터링 규칙

## 표준 기술 스택

- Framework: Next.js App Router
- Language: TypeScript
- UI: shadcn/ui
- CSS: Tailwind CSS + PostCSS
- Custom Style Extension: `.postcss`
- Global State: Zustand
- Icon: Lucide React
- Backend: FastAPI
- Database / Auth: Supabase
- Package Manager: npm
- Linter: ESLint

## 기존 코드 리팩터링

- 기존 React/Vite 기반 프론트엔드를 Next.js App Router 기반으로 전환한다.
- 표준 기술 스택과 일치하지 않는 기존 코드는 필요한 범위 내에서 리팩터링한다.
- 기존 UI 컴포넌트는 shadcn/ui와 Tailwind CSS 기반으로 전환하되, 기존 `.postcss` 스타일 시스템을 유지한다.
- 클라이언트 전역 상태는 Zustand로 통합한다.
- 역할이 중복되는 기존 라이브러리는 사용처와 의존 관계를 확인한 후 대체 및 제거한다.
- 기존 서비스의 기능, 디자인, 레이아웃 및 비즈니스 로직은 유지한다.
- FastAPI를 통한 Supabase 단일 게이트웨이 구조는 반드시 유지한다.
- 기존 PostCSS 설정, 플러그인 및 `.postcss` 파일 처리 환경은 반드시 유지한다.
- 본 리팩터링은 외과적 수정 원칙의 승인된 예외로 적용하되, 전환에 필요한 범위만 변경한다.
- 리팩터링에 대한 승인을 기존 설정 파일, 스타일 시스템 및 사용자 정의 설정의 삭제 또는 변경에 대한 승인으로 해석하지 않는다.

## PostCSS 및 스타일 시스템 보호

- PostCSS는 프론트엔드의 공식 스타일 처리 기술로 사용한다.
- 사용자 정의 스타일 파일의 공식 확장자는 `.postcss`로 지정한다.
- 기존 `.postcss` 파일을 반드시 유지한다.
- 기존 `.postcss` 파일의 확장자를 `.css`, `.scss` 등 다른 확장자로 임의 변경하지 않는다.
- 기존 `.postcss` 파일을 사용자 승인 없이 삭제, 이동, 병합 또는 이름 변경하지 않는다.
- 기존 PostCSS 설정 파일을 사용자 승인 없이 삭제, 초기화, 덮어쓰기 또는 변경하지 않는다.
- 기존 PostCSS 플러그인, 실행 순서, 옵션 및 사용자 정의 설정을 유지한다.
- `.postcss` 확장자를 처리하기 위한 빌드 설정, 로더 및 관련 의존성을 반드시 유지한다.
- Next.js 환경에서도 `.postcss` 파일을 정상적으로 불러오고 처리할 수 있도록 구성한다.
- 기존 `.postcss` 파일의 import 경로와 스타일 로딩 순서를 임의로 변경하지 않는다.
- 기존 CSS Nesting, BEM 기반 선택자, CSS 변수, 미디어쿼리 및 사용자 정의 문법을 유지한다.
- 기존 사용자 정의 스타일을 Tailwind CSS 유틸리티 클래스로 임의 치환하지 않는다.
- shadcn/ui, Tailwind CSS 및 PostCSS는 상호 대체 관계가 아닌 공존 관계로 구성한다.
- Next.js 또는 Tailwind CSS에서 유사한 기능을 제공한다는 이유로 기존 PostCSS 설정이나 플러그인을 제거하지 않는다.
- 프레임워크 전환, 라이브러리 설치 및 자동화 도구 실행 과정에서도 기존 PostCSS 설정과 `.postcss` 처리 환경을 보호한다.
- 빌드 오류 또는 호환성 문제가 발생하더라도 `.postcss` 확장자 변경이나 기존 설정 삭제를 해결 방법으로 사용하지 않는다.
- 기존 PostCSS 환경을 유지한 상태에서 문제를 해결할 수 없는 경우, 작업을 중단하고 원인과 해결 방안을 사용자에게 보고한 후 승인을 받는다.
- 본 보호 규칙은 프레임워크 전환, 리팩터링 및 의존성 정리 규칙보다 우선한다.

## 의존성 통제

- 표준 기술 스택을 임의로 변경하지 않는다.
- 기존 표준 라이브러리와 컴포넌트를 우선 재사용한다.
- 표준 기술 스택으로 전환하는 데 필요한 의존성 설치 및 제거는 허용한다.
- 단, PostCSS 및 `.postcss` 파일 처리에 필요한 기존 의존성은 임의 제거 대상에서 제외한다.
- 기존 의존성의 사용처와 의존 관계를 확인하지 않고 제거하지 않는다.
- 그 외 신규 라이브러리 설치 및 버전 변경은 사용자 승인을 받는다.
- shadcn/ui 공식 필수 의존성은 허용한다.
- 자동화 도구를 통해 기존 설정 파일이나 사용자 정의 스타일 처리 환경을 덮어쓰지 않는다.
- MUI, Ant Design, Chakra UI, Bootstrap, Redux, Jotai, Recoil, MobX, styled-components 등 표준 기술과 역할이 중복되는 라이브러리의 설치 및 사용을 금지한다.

## 코드 품질 통제

- TypeScript strict 모드를 강제한다.
- 명시적 any 및 타입 검사 우회를 금지한다.
- ESLint Error 0, Warning 0을 강제한다.
- eslint-disable, @ts-ignore, @ts-nocheck 사용을 금지한다.
- 미사용 변수 및 import를 제거한다.
- React Hooks 규칙을 엄격하게 준수한다.
- ESLint 검사 대상에서 소스 파일을 임의로 제외하지 않는다.
- 오류 해결을 목적으로 검사 규칙을 완화하거나 비활성화하지 않는다.
- 하네스 및 품질 검증 설정을 사용자 승인 없이 변경하지 않는다.
- 기존 프로젝트의 설정 파일을 사용자 승인 없이 삭제, 초기화 또는 변경하지 않는다.
- 빌드 및 품질 검사 오류를 해결하기 위해 기존 PostCSS 설정이나 `.postcss` 파일 처리 환경을 제거하지 않는다.
- 오류의 근본 원인을 분석하고 해당 소스 코드를 수정하는 것을 원칙으로 한다.

## Next.js 개발 규칙

- Next.js App Router를 사용한다.
- Server Component를 우선 사용한다.
- 필요한 경우에만 Client Component를 사용한다.
- 지역 상태는 React 기본 기능으로 관리한다.
- 클라이언트 전역 상태는 Zustand로 관리한다.
- 모든 업무 데이터 및 인증 요청은 FastAPI를 경유한다.
- Next.js 내부에 FastAPI의 비즈니스 로직을 중복 구현하지 않는다.
- 프론트엔드에서 Supabase에 직접 접근하지 않는다.
- 기존 PostCSS 설정 및 `.postcss` 파일 처리 환경을 반드시 유지한다.
- Next.js 기본 설정을 적용한다는 이유로 기존 사용자 정의 설정을 제거하지 않는다.
- Next.js의 빌드 환경에서 `.postcss` 확장자를 정상적으로 처리할 수 있도록 기존 설정을 보존한다.
- shadcn/ui 및 Tailwind CSS를 적용할 때 기존 `.postcss` 스타일과 충돌하지 않도록 구현한다.
- Clean Architecture + DDD 설계 원칙을 준수한다.
- UI, 상태 관리, API 통신 및 비즈니스 로직의 책임을 분리한다.

## 작업 완료 검증

- 미승인 의존성 및 금지 라이브러리 검사
- ESLint Error 0, Warning 0 검사
- TypeScript 타입 검사
- Production Build 검사
- 기존 기능 및 API 연동 회귀 검사
- 기존 PostCSS 설정 파일 유지 여부 검사
- 기존 PostCSS 플러그인 및 옵션 유지 여부 검사
- 기존 `.postcss` 파일 유지 여부 검사
- `.postcss` 확장자의 미승인 변경 여부 검사
- `.postcss` 파일의 import 및 빌드 처리 정상 작동 검사
- 기존 CSS Nesting 및 사용자 정의 스타일 문법 정상 작동 검사
- shadcn/ui, Tailwind CSS 및 PostCSS의 공존 여부 검사
- 기존 디자인, 레이아웃, 반응형 및 다크모드 회귀 검사
- 기존 설정 파일의 미승인 변경 및 삭제 여부 검사
- Git diff를 통한 변경 범위 및 파일 삭제 여부 검사

모든 검증을 통과해야 작업 완료로 판단한다.

검증하지 못한 항목은 사유와 함께 보고한다.

사용자 승인 없이 변경하거나 삭제한 설정 파일이 존재하는 경우 작업 완료로 판단하지 않는다.

기존 PostCSS 설정 및 `.postcss` 파일 처리 환경이 정상적으로 작동하지 않는 경우 작업 완료로 판단하지 않는다.

설정을 수정하여 코드를 통과시키지 않는다.

코드를 수정하여 설정을 통과시킨다.

기존 스타일 시스템을 제거하여 새로운 스타일 시스템을 적용하지 않는다.

기존 스타일 시스템을 유지하면서 필요한 기능을 확장한다.
