---
name: shomnu-backend
description: FastAPI 백엔드 서버 실행
disable-model-invocation: true
---

# Backend Server

다음 명령어를 백그라운드에서 실행한다.

```bash
cd backend
source venv/Scripts/activate
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```

- 접속 주소: http://127.0.0.1:8000
- Swagger: http://127.0.0.1:8000/docs
- 이미 실행 중이면 중복 실행하지 않는다.
- 실행 결과를 보고한다.
