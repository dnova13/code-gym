**프로그램이 끝나도 남도록 디스크에 적고, 다시 읽어 오는 것.** 열기 → 읽거나 쓰기 → 닫기의 세 단계입니다.

## 한 번에 읽고 쓰기

작은 파일은 통째로 다루는 것이 가장 간단합니다.

| 언어 | 모두 읽기 | 새로 쓰기 | 뒤에 이어 쓰기 |
|---|---|---|---|
| Kotlin | `File(p).readText()` | `File(p).writeText(s)` | `File(p).appendText(s)` |
| Java | `Files.readString(path)` | `Files.writeString(path, s)` | `Files.writeString(path, s, StandardOpenOption.APPEND)` |
| Go | `os.ReadFile(p)` | `os.WriteFile(p, data, 0o644)` | `os.OpenFile(p, os.O_APPEND\|os.O_CREATE\|os.O_WRONLY, 0o644)` |
| Python | `Path(p).read_text()` | `Path(p).write_text(s)` | `open(p, "a")` |
| TypeScript, JavaScript | `readFileSync(p, "utf8")` | `writeFileSync(p, s)` | `appendFileSync(p, s)` |
| C | `fread`로 직접 | `fopen(p, "w")` | `fopen(p, "a")` |
| C++ | `std::ifstream`과 `rdbuf()` | `std::ofstream out(p)` | `std::ofstream out(p, std::ios::app)` |

## 한 줄씩 읽기

큰 파일은 한 줄씩 읽어야 메모리를 적게 씁니다.

| 언어 | 문법 |
|---|---|
| Kotlin | `File(p).useLines { lines -> … }` |
| Java | `try (var lines = Files.lines(path)) { … }` |
| Go | `scanner := bufio.NewScanner(file)`, `for scanner.Scan()` |
| Python | `for line in f:` |
| TypeScript, JavaScript | `for await (const line of file.readLines())` |
| C | `while (fgets(buf, sizeof buf, f))` |
| C++ | `while (std::getline(in, line))` |

## 닫기를 잊지 않는 문법

연 파일은 꼭 닫아야 합니다. 닫지 않으면 적은 내용이 디스크에 안 남을 수 있습니다. 중간에 에러가 나도 닫히는 문법을 씁니다.

| 언어 | 문법 |
|---|---|
| Kotlin | `file.bufferedWriter().use { it.write(s) }` |
| Java | `try (var out = Files.newBufferedWriter(path)) { … }` |
| Go | 열자마자 `defer file.Close()` |
| Python | `with open(p) as f:` |
| TypeScript, JavaScript | `readFileSync`처럼 한 번에 하는 함수는 닫을 것이 없음 |
| C | `fclose(f)`를 직접 부름 |
| C++ | 변수가 사라질 때 저절로 닫힘 |

## 파일이 없을 때

| 언어 | 생기는 일 |
|---|---|
| Kotlin, Java | `NoSuchFileException`이나 `FileNotFoundException` |
| Go | `err`가 옴. `errors.Is(err, os.ErrNotExist)`로 확인 |
| Python | `FileNotFoundError` |
| TypeScript, JavaScript | `code`가 `"ENOENT"`인 에러 |
| C | `fopen`이 `NULL`을 돌려줌 |
| C++ | 에러 없이 스트림이 거짓이 됨. `if (!in)`으로 확인 |

## 자주 하는 실수

- **쓰기로 열면 원래 내용이 바로 지워집니다.** 이어 쓰려면 "추가"로 엽니다.
- **"있는지 확인하고 열기"보다 "열어 보고 실패를 처리하기"가 안전합니다.** 확인과 열기 사이에 파일이 지워질 수 있습니다.
- **경로는 소스 파일이 아니라 프로그램을 실행한 폴더가 기준입니다.**
- **Java의 `Files.lines`는 닫아야 합니다.** `readAllLines`는 알아서 닫습니다.
- **Go의 `Scanner`는 한 줄이 64KB를 넘으면 멈춥니다.** `scanner.Err()`를 확인합니다.
- **Python에서 `encoding="utf-8"`을 적지 않으면 윈도우에서 한글이 깨질 수 있습니다.**
- **JavaScript, TypeScript에서 `"utf8"`을 빼면 글자가 아니라 바이트 묶음(`Buffer`)이 옵니다.**
- **C에서 `while (!feof(f))`로 돌면 마지막 줄을 두 번 처리합니다.** `fgets`의 결과를 확인합니다.
- **C++의 `ofstream`은 열지 못해도 조용합니다.** 쓰기 전에 `if (!out)`을 확인합니다.
