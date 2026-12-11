from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()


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
