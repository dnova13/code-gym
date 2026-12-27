# 서버에 배포하기

필요한 것: Docker, HTTPS가 되는 nginx.

1. 언어별 실행 이미지를 만든다. 처음에는 오래 걸린다.

   ```bash
   ./scripts/build-images.sh
   ```

2. `.env.example`을 `.env`로 복사하고 채운다. HTTPS 뒤에서 돌리므로 `COOKIE_SECURE`와 `TRUST_PROXY`는 `true`로 둔다.

3. 앱을 켠다. 이 단계에서는 서버 안에서만 접속된다.

   ```bash
   docker compose up -d --build
   ```

4. **외부에 공개하기 전에 관리자 비밀번호를 바꾼다.** `ADMIN_INITIAL_PASSWORD`를 정했다면 이미 바뀌어 있다. 정하지 않았다면 내 컴퓨터에서 `ssh -L 4300:127.0.0.1:4300 <서버>`로 연결한 뒤 `http://localhost:4300`에서 바꾼다. Safari는 이 주소에서 로그인이 유지되지 않으므로 Chrome이나 Firefox를 쓴다.

5. `nginx.conf.example`을 참고해 nginx를 연결한다.

## 기억할 점

- `runner`는 Docker 제어 권한이 있다. 포트를 밖으로 열지 않는다.
- 사용자는 서버에서 코드를 실행할 수 있다. 믿을 수 있는 사람만 추가한다.
- 학습 기록은 `data` 볼륨에 있다. 백업은 이렇게 한다.

  ```bash
  docker compose exec app node -e "require('better-sqlite3')('/app/data/code-gym.db').backup('/app/data/backup.db')"
  ```

  ```bash
  docker compose cp app:/app/data/backup.db ./code-gym-backup.db
  ```
