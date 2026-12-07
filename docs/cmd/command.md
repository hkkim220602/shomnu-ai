bash start.sh
bash start.sh --install
chmod +x start.sh

<!-- code .

명령어 설명
conda --version Conda 버전 확인
conda info Conda 환경 정보 확인
conda info --base Conda 설치 경로 확인
conda env list 전체 가상환경 목록 확인
conda create -n venv python=3.12 Python 3.12 가상환경 생성
conda activate venv venv 가상환경 활성화
conda deactivate 현재 가상환경 비활성화
conda remove -n venv --all venv 가상환경 전체 삭제
conda list 현재 환경에 설치된 패키지 확인
conda install numpy NumPy 패키지 설치
conda remove numpy NumPy 패키지 삭제
conda update conda Conda 업데이트
conda config --set auto_activate_base false base 환경 자동 활성화 방지

---

cd backend
conda init powershell
& " -->

# 깃 셋팅

git fetch origin
git pull origin main

# 깃 허브 푸시 명령어

git add .
git commit -m "업데이트"
git push
