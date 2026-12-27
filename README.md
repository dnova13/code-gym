# code-gym

여러 언어를 오가다 잊어버린 문법을 다시 익히는 연습장입니다. 코드를 실제로 실행하고 채점합니다.

- **문법**: Kotlin, Java, Go, Python, TypeScript, JavaScript, C, C++. 언어를 고르면 그 언어로 연습하고, 다른 언어와 나란히 비교할 수도 있습니다
- **알고리즘**: 같은 문제를 원하는 언어로, 빈칸 채우기 또는 직접 쓰기
- **AI·데이터**: NumPy, pandas, scikit-learn, PyTorch
- **자유 스크립트**: 문제 없이 내 코드를 쓰고 실행. 이름을 붙여 여러 개 저장할 수 있습니다
- **자동 완성**: 치는 동안 키워드, 함수, 문법 틀을 한글 설명과 함께 보여 줍니다
- **속성**: 시간이 없을 때 핵심만 5문제씩
- **코드 정리**: 편집기에서 `Ctrl+S`(Mac은 `⌘S`도 가능)를 누르면 들여쓰기와 띄어쓰기를 맞춰 줍니다

전체 계획은 [PLAN.md](PLAN.md)에 있습니다.

## 실행

Node.js 22 이상과 Docker가 필요합니다. Docker를 켠 상태에서 실행하세요.

```bash
npm install
```

언어별 실행 이미지를 만듭니다. 처음 한 번만 하면 됩니다.

```bash
npm run images
```

```bash
npm run dev
```

http://localhost:5173 을 열고 `admin` / `admin`으로 로그인하면 새 비밀번호를 정하는 화면이 나옵니다.

서버에 올리는 방법은 [deploy/README.md](deploy/README.md)에 있습니다.

## 설정

학습 규칙은 [config/learning.json](config/learning.json)에서 바꿉니다. 자주 틀리는 기준, 복습 간격, 속성 문제 수, 하루 실행 횟수 등이 있습니다.

## 내용 추가

주제 하나가 폴더 하나입니다. 목록은 `content/curriculum.yaml`에 있고, 폴더에 `guide.md`가 생기면 "준비 중"이 풀립니다.

```text
content/syntax/basic/type-conversion/
├── guide.md              설명
├── compare/kotlin.kt …   언어별 비교 코드
└── problems/kotlin.yaml …  언어별 문제
```

알고리즘은 `problems.yaml`, 언어별 `solutions/`, 채점용 입력을 만드는 `tests.mjs`로 이루어집니다.

| 표시 | 뜻 |
|---|---|
| `⟦정답⟧` | 빈칸이 되는 부분 |
| `// <solve> 임시코드` … `// <end>` | 직접 쓰는 부분 (Python은 `#`) |
| ` ```kotlin run ` | 설명 안에서 실행 버튼이 달리는 코드 |
| ` ```steps ` | 한 단계씩 넘겨 보는 그림 |

내용을 고친 뒤에는 모든 예시 코드와 모범 답안을 실행해서 확인합니다.

```bash
npm run verify -- type-conversion
```

## 확인

```bash
npm test
```

```bash
npm run typecheck
```
