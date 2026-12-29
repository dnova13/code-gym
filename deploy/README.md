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

3. 앱을 켠다. 8081은 서버 안에서만 열리므로 이 단계에서는 밖에서 접속되지 않는다.

   ```bash
   docker compose up -d --build
   ```

4. **외부에 공개하기 전에 관리자 비밀번호를 바꾼다.** 내 컴퓨터에서 `ssh -L 8081:127.0.0.1:8081 <서버>`로 연결한 뒤 `http://localhost:8081`에서 `.env`의 `ADMIN_INITIAL_PASSWORD`로 로그인하면 새 비밀번호를 정하게 된다. Safari는 이 주소에서 로그인이 유지되지 않으므로 Chrome이나 Firefox를 쓴다.

5. `nginx.conf.example`을 참고해 nginx를 연결한다.

## 도메인 아래 `/code/`에 두기

포트나 서브도메인을 늘리지 않고 이미 쓰는 도메인에 붙이는 방법이다.

1. `.env`에 주소를 적는다. 다른 이름으로 바꿀 때도 이 값과 nginx 설정만 고친다.

   ```text
   BASE_PATH=/code/
   ```

2. 다시 빌드한다. 주소는 빌드할 때 화면 파일에 들어가므로 다시 켜기만 해서는 바뀌지 않는다.

   ```bash
   docker compose up -d --build
   ```

3. `nginx.conf.example`의 "방법 2"를 도메인의 `server` 블록에 넣고 nginx를 다시 읽힌다.

이렇게 바꾼 뒤에는 `http://localhost:8081`로 바로 열면 빈 화면이 나온다. nginx를 거친 `/code/` 주소로 연다.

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
