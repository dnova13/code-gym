# 서버에 배포하기

필요한 것: Docker, HTTPS가 되는 nginx.

1. 언어별 실행 이미지를 만든다. 처음에는 오래 걸린다.

   ```bash
   ./scripts/build-images.sh
   ```

2. `.env`를 만든다. 첫 관리자 비밀번호와 토큰이 랜덤값으로 들어간다. Node.js가 없으면 `.env.example`을 `.env`로 복사해 직접 채운다. 비밀번호는 12자 이상이어야 한다.

   ```bash
   npm run env
   ```

   HTTPS 뒤에서 돌리므로 `COOKIE_SECURE`와 `TRUST_PROXY`는 `true`로 둔다.

3. 방화벽에서 8081 포트를 막은 뒤 앱을 켠다. 8081은 모든 주소에 열리므로, 막지 않으면 HTTPS를 거치지 않고 바로 접속된다. Docker가 여는 포트는 `ufw`로 막히지 않으니 클라우드 방화벽을 쓰거나, `docker-compose.yml`의 포트를 `127.0.0.1:8081:4300`으로 바꾼다.

   ```bash
   docker compose up -d --build
   ```

4. **외부에 공개하기 전에 관리자 비밀번호를 바꾼다.** 내 컴퓨터에서 `ssh -L 8081:127.0.0.1:8081 <서버>`로 연결한 뒤 `http://localhost:8081`에서 `.env`의 `ADMIN_INITIAL_PASSWORD`로 로그인하면 새 비밀번호를 정하게 된다. Safari는 이 주소에서 로그인이 유지되지 않으므로 Chrome이나 Firefox를 쓴다.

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
