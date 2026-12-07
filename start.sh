#!/usr/bin/env bash

# 오류 발생 시 스크립트 실행 중단
set -e
set -o pipefail

# ========================================
# 프로젝트 환경 설정
# ========================================

PROJECT_NAME="SHOMNU AI"
CONDA_ENV="venv"

BACKEND_HOST="127.0.0.1"
BACKEND_PORT="8000"

FRONTEND_HOST="127.0.0.1"
FRONTEND_PORT="5173"

# 프로젝트 최상위 경로 설정
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Backend / Frontend 경로 설정
BACKEND_DIR="$ROOT_DIR/backend"
FRONTEND_DIR="$ROOT_DIR/frontend"

# 프로젝트 최상위 경로 이동
cd "$ROOT_DIR"

# ========================================
# 터미널 출력 색상 설정
# ========================================

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
CYAN='\033[0;36m'
RESET='\033[0m'

# ========================================
# 공통 메시지 함수
# ========================================

info() {
    echo -e "${CYAN}[INFO]${RESET} $1"
}

success() {
    echo -e "${GREEN}[SUCCESS]${RESET} $1"
}

warning() {
    echo -e "${YELLOW}[WARNING]${RESET} $1"
}

error() {
    echo -e "${RED}[ERROR]${RESET} $1" >&2
    exit 1
}

# ========================================
# 프로젝트 디렉토리 확인
# ========================================

info "프로젝트 디렉토리 확인"

[[ -d "$BACKEND_DIR" ]] \
    || error "backend 디렉토리가 없습니다."

[[ -d "$FRONTEND_DIR" ]] \
    || error "frontend 디렉토리가 없습니다."

[[ -f "$BACKEND_DIR/main.py" ]] \
    || error "Backend main.py 파일이 없습니다."

[[ -f "$FRONTEND_DIR/package.json" ]] \
    || error "Frontend package.json 파일이 없습니다."

success "프로젝트 디렉토리 확인 완료"

# ========================================
# Conda 설치 확인
# ========================================

info "Conda 설치 여부 확인"

command -v conda >/dev/null 2>&1 \
    || error "Conda가 설치되어 있지 않습니다."

CONDA_BASE="$(conda info --base)"

# Windows 경로를 Git Bash 경로로 변환
if command -v cygpath >/dev/null 2>&1; then
    CONDA_BASE="$(cygpath -u "$CONDA_BASE")"
fi

CONDA_SCRIPT="$CONDA_BASE/etc/profile.d/conda.sh"

[[ -f "$CONDA_SCRIPT" ]] \
    || error "Conda 초기화 스크립트가 없습니다."

# Conda 초기화
source "$CONDA_SCRIPT"

success "Conda 초기화 완료"

# ========================================
# Conda 가상환경 활성화
# ========================================

info "Conda 가상환경 활성화: $CONDA_ENV"

conda activate "$CONDA_ENV" \
    || error "Conda 가상환경 활성화 실패"

success "Conda 가상환경 활성화 완료"

# ========================================
# 개발 도구 확인
# ========================================

command -v python >/dev/null 2>&1 \
    || error "Python을 찾을 수 없습니다."

command -v node >/dev/null 2>&1 \
    || error "Node.js를 찾을 수 없습니다."

command -v npm >/dev/null 2>&1 \
    || error "npm을 찾을 수 없습니다."

echo " Python : $(python --version)"
echo " Node   : $(node --version)"
echo " npm    : $(npm --version)"
echo " Conda  : $(conda --version)"

# ========================================
# 의존성 강제 재설치 옵션
# ========================================

FORCE_INSTALL=false

if [[ "${1:-}" == "--install" ]]; then
    FORCE_INSTALL=true
fi

# ========================================
# Backend 의존성 설치
# ========================================

info "Backend 의존성 확인"

if [[ -f "$BACKEND_DIR/requirements.txt" ]]; then

    if [[ "$FORCE_INSTALL" == true ]] || \
       ! python -c "import fastapi, uvicorn" >/dev/null 2>&1; then

        info "Backend 패키지 설치"

        python -m pip install \
            -r "$BACKEND_DIR/requirements.txt"

        success "Backend 패키지 설치 완료"

    else

        success "FastAPI 및 Uvicorn 설치 확인"

    fi

else

    warning "requirements.txt 파일이 없습니다."

fi

# ========================================
# Frontend 의존성 설치
# ========================================

info "Frontend 의존성 확인"

if [[ "$FORCE_INSTALL" == true ]] || \
   [[ ! -d "$FRONTEND_DIR/node_modules" ]]; then

    (
        cd "$FRONTEND_DIR"

        if [[ -f "package-lock.json" ]]; then
            npm ci
        else
            npm install
        fi
    )

    success "Frontend 패키지 설치 완료"

else

    success "Frontend 패키지 설치 생략"

fi

# ========================================
# 포트 사용 여부 확인
# ========================================

check_port() {

    local PORT="$1"

    if ! python -c '
import socket
import sys

with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
    sock.bind(("127.0.0.1", int(sys.argv[1])))
' "$PORT" >/dev/null 2>&1; then

        error "$PORT 포트를 사용할 수 없습니다."

    fi

}

info "개발 서버 포트 확인"

check_port "$BACKEND_PORT"
check_port "$FRONTEND_PORT"

success "포트 확인 완료"

# ========================================
# 프로세스 ID 초기화
# ========================================

BACKEND_PID=""
FRONTEND_PID=""

# ========================================
# 프로세스 종료 함수
# ========================================

stop_process() {

    local PID="$1"

    [[ -n "$PID" ]] || return 0

    # Windows 프로세스 트리 종료
    if command -v taskkill.exe >/dev/null 2>&1 && \
       [[ -r "/proc/$PID/winpid" ]]; then

        local WIN_PID

        WIN_PID="$(cat "/proc/$PID/winpid")"

        MSYS2_ARG_CONV_EXCL="*" \
            taskkill.exe /PID "$WIN_PID" /T /F \
            >/dev/null 2>&1 || true

    fi

    kill "$PID" >/dev/null 2>&1 || true

}

# ========================================
# 서버 종료 처리
# ========================================

cleanup() {

    trap - EXIT INT TERM

    echo ""
    warning "개발 서버 종료 중..."

    stop_process "$FRONTEND_PID"
    stop_process "$BACKEND_PID"

    success "서버 종료 처리 완료"

}

trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

# ========================================
# 개발 서버 실행 정보
# ========================================

echo ""
echo -e "${CYAN}========================================${RESET}"
echo -e "${CYAN} $PROJECT_NAME Development Server${RESET}"
echo -e "${CYAN}========================================${RESET}"

echo " Project     : $ROOT_DIR"
echo " Environment : $CONDA_ENV"
echo ""

echo -e "${GREEN} Backend  : http://$BACKEND_HOST:$BACKEND_PORT${RESET}"
echo -e "${GREEN} Frontend : http://$FRONTEND_HOST:$FRONTEND_PORT${RESET}"
echo -e "${GREEN} Swagger  : http://$BACKEND_HOST:$BACKEND_PORT/docs${RESET}"
echo -e "${GREEN} ReDoc    : http://$BACKEND_HOST:$BACKEND_PORT/redoc${RESET}"

echo ""
echo " Stop Server : Ctrl + C"
echo -e "${CYAN}========================================${RESET}"
echo ""

# ========================================
# Backend 서버 실행
# ========================================

info "Backend 서버 실행"

(
    cd "$BACKEND_DIR"

    exec python -m uvicorn main:app \
        --host "$BACKEND_HOST" \
        --port "$BACKEND_PORT" \
        --reload
) &

BACKEND_PID=$!

info "Backend PID: $BACKEND_PID"

# ========================================
# Frontend 서버 실행
# ========================================

info "Frontend 서버 실행"

(
    cd "$FRONTEND_DIR"

    exec npm run dev -- \
        --host "$FRONTEND_HOST" \
        --port "$FRONTEND_PORT" \
        --strictPort
) &

FRONTEND_PID=$!

info "Frontend PID: $FRONTEND_PID"

# ========================================
# 서버 프로세스 대기
# ========================================

info "Backend / Frontend 프로세스 실행 중"

# 어느 한쪽 서버가 종료되면 나머지 서버도 종료
wait -n "$BACKEND_PID" "$FRONTEND_PID"
