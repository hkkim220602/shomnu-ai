# ========================================
# Python 기본 라이브러리
# ========================================

# 운영체제 환경 변수 조회
import os

# 정규표현식을 이용한 문자열 검색 및 패턴 분석
import re

# 서버 로그 관리
import logging
from copy import deepcopy

# 파일 및 디렉터리 경로 관리
from pathlib import Path

# 날짜 및 시간 관리
from datetime import datetime, timezone, timedelta

# 데이터 캐싱
from functools import lru_cache

# ========================================
# 외부 라이브러리
# ========================================

# HTTP 비동기 클라이언트
import httpx

# .env 파일 환경 변수 로딩
from dotenv import load_dotenv

# FastAPI 웹 API 프레임워크 및 예외 처리
from fastapi import FastAPI, HTTPException

# CORS 통신 설정
from fastapi.middleware.cors import CORSMiddleware

# 요청 데이터 모델 및 유효성 검증
from pydantic import BaseModel

if __package__:
    from .titanic.controller.titanic_controller import get_titanic
    from .titanic.controller.titanic_controller import router as titanic_router
else:
    from titanic.controller.titanic_controller import get_titanic
    from titanic.controller.titanic_controller import router as titanic_router

# ========================================
# 프로젝트 기본 정보
# ========================================

PROJECT_NAME = "SHOMNU AI"
PROJECT_VERSION = "1.0.0"

# 한국 표준 시간대
KST = timezone(timedelta(hours=9))


# ========================================
# 프로젝트 경로 설정
# ========================================

# 백엔드 최상위 경로
BASE_DIR = Path(__file__).resolve().parent

# 프로젝트 최상위 경로
ROOT_DIR = BASE_DIR.parent

# Markdown 데이터 디렉터리
RFP_DIR = BASE_DIR / "data" / "RFP"


# ========================================
# 환경 변수 설정
# ========================================

# 로컬 환경 변수 로딩
# Vercel에서는 등록된 환경 변수를 사용
load_dotenv(BASE_DIR / ".env")

# Supabase 프로젝트 URL
SUPABASE_URL = (
    os.getenv(
        "SUPABASE_URL",
        "",
    )
    .strip()
    .rstrip("/")
)

# Supabase 공개 API 키
SUPABASE_KEY = os.getenv(
    "SUPABASE_PUBLISHABLE_KEY",
    "",
).strip()


# ========================================
# 서버 로그 설정
# ========================================

logging.basicConfig(
    level=logging.INFO,
    format="[%(levelname)s] %(message)s",
)

logger = logging.getLogger("shomnu-ai")


# ========================================
# FastAPI 애플리케이션 생성
# ========================================

app = FastAPI(
    title=f"{PROJECT_NAME} API",
    description="SHOMNU AI Backend API Server",
    version=PROJECT_VERSION,
)
app.include_router(titanic_router)

default_openapi = app.openapi


def openapi_with_titanic_example():
    schema = deepcopy(default_openapi())
    try:
        example = get_titanic().model_dump()
    except OSError:
        logger.warning("Unable to load the Titanic response example", exc_info=True)
        return schema

    response = schema["paths"]["/titanic"]["get"]["responses"]["200"]
    response["content"]["application/json"]["example"] = example
    return schema


app.openapi = openapi_with_titanic_example


# ========================================
# CORS 통신 설정
# ========================================

# 프론트엔드 통신 허용 주소
FRONTEND_ORIGINS = [
    # 로컬 개발 환경
    "http://127.0.0.1:5173",
    "http://localhost:5173",
    # 운영 환경
    "https://shomnu.com",
    "https://www.shomnu.com",
]

# CORS 미들웨어 등록
app.add_middleware(
    CORSMiddleware,
    allow_origins=FRONTEND_ORIGINS,
    allow_credentials=False,
    allow_methods=[
        "GET",
        "POST",
        "OPTIONS",
    ],
    allow_headers=[
        "Content-Type",
        "Authorization",
    ],
)


# ========================================
# Markdown 데이터 로딩
# ========================================


def load_markdown(filename: str) -> dict:

    # Markdown 파일 경로
    file_path = RFP_DIR / filename

    # 파일 존재 여부 확인
    if not file_path.is_file():
        raise FileNotFoundError(f"Markdown 데이터 파일을 찾을 수 없습니다: {file_path}")

    # Markdown 파일 읽기
    content = file_path.read_text(encoding="utf-8")

    # 검색 결과 저장 객체
    result = {}

    # 테이블 헤더 확인
    header_found = False

    for line in content.splitlines():

        # 앞뒤 공백 제거
        line = line.strip()

        # Markdown 테이블이 아닌 경우 제외
        if not line.startswith("|"):
            header_found = False
            continue

        # 테이블 열 분리
        columns = [column.strip() for column in line.strip("|").split("|")]

        # 2열 테이블만 처리
        if len(columns) != 2:
            continue

        # 키와 값 분리
        key, value = columns

        # Markdown 테이블 구분선 제외
        if all(re.fullmatch(r":?-+:?", column) for column in columns):
            continue

        # 첫 번째 행은 테이블 헤더로 처리
        if not header_found:
            header_found = True
            continue

        # 빈 데이터 제외
        if not key or not value:
            continue

        # 숫자 데이터 변환
        if value.isdecimal():
            value = int(value)

        # 딕셔너리 저장
        result[key] = value

    # 데이터 존재 여부 확인
    if not result:
        raise ValueError(f"검색 데이터가 없습니다: {file_path}")

    # 데이터 로딩 로그
    logger.info(
        "Markdown 데이터 로딩 완료: %s (%d개)",
        filename,
        len(result),
    )

    return result


# ========================================
# 정규표현식 자동 생성
# ========================================


def create_pattern(data: dict) -> str:

    # 검색 데이터 존재 여부 확인
    if not data:
        raise ValueError("정규표현식을 생성할 데이터가 없습니다.")

    # 긴 검색어부터 우선 검색하도록 정렬
    keys = sorted(
        data.keys(),
        key=len,
        reverse=True,
    )

    # 정규표현식 특수문자 이스케이프 처리
    return "|".join(map(re.escape, keys))


# ========================================
# 지식 데이터 연결 및 캐싱
# ========================================


@lru_cache(maxsize=1)
def load_knowledge_data() -> dict:

    # 수도 데이터
    capitals = load_markdown("capitals.md")

    # 행성 데이터
    planets = load_markdown("planets.md")

    # 통화 데이터
    currencies = load_markdown("currencies.md")

    # 국가명 검색 패턴
    country_pattern = re.compile(
        create_pattern(
            {
                **capitals,
                **currencies,
            }
        )
    )

    # 행성명 검색 패턴
    planet_pattern = re.compile(create_pattern(planets))

    # 지식 데이터 반환
    return {
        "capitals": capitals,
        "planets": planets,
        "currencies": currencies,
        "country_pattern": country_pattern,
        "planet_pattern": planet_pattern,
    }


# ========================================
# 질문 의도 검색 패턴
# ========================================

# 수도 관련 키워드
CAPITAL_INTENT = re.compile(
    r"수도|capital",
    re.IGNORECASE,
)

# 통화 관련 키워드
CURRENCY_INTENT = re.compile(
    r"통화|화폐|돈|currency",
    re.IGNORECASE,
)

# 행성 순서 관련 키워드
PLANET_INTENT = re.compile(
    r"순서|몇\s*번째|번째|위치",
    re.IGNORECASE,
)


# ========================================
# 질문 문자열 정규화
# ========================================


def normalize_question(question: str) -> str:

    # 앞뒤 공백 제거
    question = question.strip()

    # 불필요한 문장부호 제거
    question = re.sub(
        r"[?!.,]+",
        " ",
        question,
    )

    # 연속된 공백을 하나로 변경
    question = re.sub(
        r"\s+",
        " ",
        question,
    )

    return question.strip()


# ========================================
# 한글 조사 자동 처리
# ========================================


def get_particle(word: str) -> str:

    # 빈 문자열 처리
    if not word:
        return "는"

    # 마지막 문자 추출
    last_char = word[-1]

    # 한글 완성형 문자 확인
    if "가" <= last_char <= "힣":

        # 한글 받침 여부 확인
        has_batchim = (ord(last_char) - ord("가")) % 28 != 0

        return "은" if has_batchim else "는"

    # 한글 이외의 문자는 기본 조사 적용
    return "는"


# ========================================
# 요청 데이터 모델
# ========================================


# 챗봇 질문 요청 모델
class Question(BaseModel):
    question: str


# 로그인 요청 모델
class LoginRequest(BaseModel):
    email: str
    password: str


# ========================================
# Supabase 로그인 인증 API
# ========================================


@app.post("/login")
async def login(data: LoginRequest):

    # 이메일 앞뒤 공백 제거
    email = data.email.strip()

    # 비밀번호 원본 유지
    password = data.password

    # 필수 입력값 확인
    if not email or not password:
        raise HTTPException(
            status_code=400,
            detail="이메일과 비밀번호를 모두 입력해 주세요.",
        )

    # 로그인 요청 시간
    login_time = datetime.now(KST).strftime("%Y-%m-%d %H:%M:%S")

    # 개인정보를 제외한 로그인 요청 로그
    logger.info(
        "로그인 인증 요청 | 진입시간: %s (KST)",
        login_time,
    )

    # Supabase 환경 변수 확인
    if not SUPABASE_URL or not SUPABASE_KEY:

        logger.error("Supabase 환경 변수가 설정되지 않았습니다.")

        raise HTTPException(
            status_code=500,
            detail="Supabase 환경 변수가 설정되지 않았습니다.",
        )

    # ========================================
    # Supabase 인증 요청
    # ========================================

    try:

        async with httpx.AsyncClient(timeout=10.0) as client:

            response = await client.post(
                f"{SUPABASE_URL}/auth/v1/token?grant_type=password",
                headers={
                    "apikey": SUPABASE_KEY,
                    "Content-Type": "application/json",
                },
                json={
                    "email": email,
                    "password": password,
                },
            )

    # 요청 시간 초과
    except httpx.TimeoutException:

        logger.error("Supabase 인증 요청 시간 초과")

        raise HTTPException(
            status_code=504,
            detail="인증 서버의 응답 시간이 초과되었습니다.",
        )

    # HTTP 통신 오류
    except httpx.HTTPError:

        logger.error("Supabase 인증 서버 연결 실패")

        raise HTTPException(
            status_code=502,
            detail="Supabase 인증 서버에 연결할 수 없습니다.",
        )

    # ========================================
    # Supabase 인증 실패 처리
    # ========================================

    if response.status_code != 200:

        # 요청 횟수 제한
        if response.status_code == 429:

            raise HTTPException(
                status_code=429,
                detail="로그인 요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
            )

        # Supabase 서버 오류
        if response.status_code >= 500:

            logger.error(
                "Supabase 서버 오류: %s",
                response.status_code,
            )

            raise HTTPException(
                status_code=502,
                detail="인증 서버에 일시적인 문제가 발생했습니다.",
            )

        # 오류 응답 데이터 확인
        try:
            error_data = response.json()

        except ValueError:
            error_data = {}

        # 응답 데이터 형식 검증
        if not isinstance(error_data, dict):
            error_data = {}

        # Supabase 오류 코드 확인
        error_code = error_data.get("error_code") or error_data.get("error")

        # 이메일 인증 미완료
        if error_code == "email_not_confirmed":

            detail = "이메일 인증이 완료되지 않았습니다."

        # 사용 제한 계정
        elif error_code == "user_banned":

            detail = "사용이 제한된 계정입니다."

        # 이메일 또는 비밀번호 오류
        elif response.status_code in (
            400,
            401,
            403,
            422,
        ):

            detail = "이메일 또는 비밀번호가 올바르지 않거나 " "승인되지 않는 계정입니다."

        # 기타 인증 서버 응답 오류
        else:

            raise HTTPException(
                status_code=502,
                detail="Supabase 인증 요청이 정상적으로 처리되지 않았습니다.",
            )

        # 로그인 인증 실패
        raise HTTPException(
            status_code=401,
            detail=detail,
        )

    # ========================================
    # Supabase 인증 성공 처리
    # ========================================

    try:

        payload = response.json()

    except ValueError:

        raise HTTPException(
            status_code=502,
            detail="Supabase 응답 형식이 올바르지 않습니다.",
        )

    # 응답 데이터 형식 검증
    if not isinstance(payload, dict):

        raise HTTPException(
            status_code=502,
            detail="Supabase 응답 데이터가 올바르지 않습니다.",
        )

    # 액세스 토큰 확인
    access_token = payload.get("access_token")

    # 사용자 정보 확인
    user = payload.get("user")

    # 사용자 객체 검증
    if not isinstance(user, dict):
        user = {}

    # 사용자 이메일 확인
    user_email = user.get("email")

    # 로그인 승인 정보 검증
    if (
        not isinstance(access_token, str)
        or not access_token
        or not isinstance(user_email, str)
        or not user_email
        or user_email.lower() != email.lower()
    ):

        raise HTTPException(
            status_code=401,
            detail="Supabase 로그인 승인 확인에 실패했습니다.",
        )

    # 로그인 성공 로그
    logger.info("로그인 인증 성공")

    # 로그인 결과 반환
    return {
        "email": user_email,
        "access_token": access_token,
    }


# ========================================
# 챗봇 API
# ========================================


@app.post("/chat")
def chat(data: Question):

    # 질문 문자열 정규화
    question = normalize_question(data.question)

    # 빈 질문 확인
    if not question:

        raise HTTPException(
            status_code=400,
            detail="질문을 입력해 주세요.",
        )

    # ========================================
    # 지식 데이터 로딩
    # ========================================

    try:

        knowledge = load_knowledge_data()

    except (OSError, ValueError):

        logger.exception("지식 데이터 로딩 실패")

        raise HTTPException(
            status_code=503,
            detail="지식 데이터를 불러올 수 없습니다.",
        )

    # 수도 데이터
    capitals = knowledge["capitals"]

    # 행성 데이터
    planets = knowledge["planets"]

    # 통화 데이터
    currencies = knowledge["currencies"]

    # 국가명 검색 패턴
    country_pattern = knowledge["country_pattern"]

    # 행성명 검색 패턴
    planet_pattern = knowledge["planet_pattern"]

    # ========================================
    # 국가 및 행성 검색
    # ========================================

    country_match = country_pattern.search(question)

    planet_match = planet_pattern.search(question)

    # ========================================
    # 질문 의도 검색
    # ========================================

    capital_intent = CAPITAL_INTENT.search(question)

    currency_intent = CURRENCY_INTENT.search(question)

    planet_intent = PLANET_INTENT.search(question)

    # ========================================
    # 국가 정보 검색
    # ========================================

    if country_match:

        # 국가 이름
        country = country_match.group(0)

        # 수도 정보
        capital = capitals.get(
            country,
            "정보 없음",
        )

        # 통화 정보
        currency = currencies.get(
            country,
            "정보 없음",
        )

        # 수도와 통화를 동시에 질문
        if capital_intent and currency_intent:

            return {"answer": (f"{country}의 수도는 {capital}, " f"통화는 {currency}입니다.")}

        # 수도 질문
        if capital_intent:

            return {"answer": f"{capital}입니다."}

        # 통화 질문
        if currency_intent:

            return {"answer": f"{currency}입니다."}

        # 국가 이름만 검색
        if question in (
            country,
            country + "은",
            country + "는",
        ):

            return {"answer": (f"{country}의 수도는 {capital}, " f"통화는 {currency}입니다.")}

    # ========================================
    # 행성 정보 검색
    # ========================================

    if planet_match:

        # 행성 이름
        planet = planet_match.group(0)

        # 한글 조사 자동 처리
        particle = get_particle(planet)

        # 행성 순서 정보
        planet_order = planets.get(
            planet,
            "정보 없음",
        )

        # 행성 이름 또는 순서 질문
        if planet_intent or question in (
            planet,
            planet + particle,
        ):

            return {"answer": (f"{planet}{particle} " f"{planet_order}번째 행성입니다.")}

    # ========================================
    # 검색 결과 없음
    # ========================================

    return {"answer": "해당 정보가 없습니다."}


# ========================================
# 백엔드 서버 상태 확인 API
# ========================================


@app.get("/health")
def health_check():

    return {
        "status": "success",
        "message": "백엔드 서버가 정상적으로 연결되었습니다.",
    }


# ========================================
# 지식 데이터 상태 확인 API
# ========================================


@app.get("/health/knowledge")
def knowledge_health_check():

    try:

        knowledge = load_knowledge_data()

        return {
            "status": "success",
            "message": "지식 데이터가 정상적으로 연결되었습니다.",
            "data": {
                "capitals": len(knowledge["capitals"]),
                "planets": len(knowledge["planets"]),
                "currencies": len(knowledge["currencies"]),
            },
        }

    except (OSError, ValueError):

        logger.exception("지식 데이터 상태 확인 실패")

        raise HTTPException(
            status_code=503,
            detail="지식 데이터 연결에 실패했습니다.",
        )


# ========================================
# 백엔드 기본 API
# ========================================


@app.get("/")
def root():

    return {
        "service": PROJECT_NAME,
        "version": PROJECT_VERSION,
        "status": "running",
        "message": "SHOMNU AI API Server",
        "docs": "/docs",
        "health": "/health",
    }
