---
name: shomnu-git
description: Git 변경사항 추가, 커밋 및 푸시
disable-model-invocation: true
---

# Git Update

프로젝트 루트에서 다음 명령어를 순서대로 실행한다.

```bash
git add .
git commit -m "message"
git push
```

- 커밋 메시지가 입력되면 해당 메시지를 사용한다.
- 메시지가 없으면 "수업내용 업데이트"를 사용한다.
- 변경사항이 없으면 커밋하지 않는다.
- 인증 정보 및 비밀키 파일은 커밋에서 제외한다.
- 오류 발생 시 실행을 중단하고 보고한다.
- 실행 결과를 보고한다.
