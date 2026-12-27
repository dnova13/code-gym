**프로그램 밖에서 값을 읽고, 결과를 내보내는 것.** 여기서는 키보드(표준 입력)와 화면(표준 출력)을 다룹니다.

## 출력

| 언어 | 줄바꿈 있음 | 줄바꿈 없음 | 형식 맞추기 |
|---|---|---|---|
| Kotlin | `println(x)` | `print(x)` | `println("%5d".format(n))` |
| Java | `System.out.println(x)` | `System.out.print(x)` | `System.out.printf("%5d%n", n)` |
| Go | `fmt.Println(x)` | `fmt.Print(x)` | `fmt.Printf("%5d\n", n)` |
| Python | `print(x)` | `print(x, end="")` | `print(f"{n:5d}")` |
| TypeScript, JavaScript | `console.log(x)` | `process.stdout.write(s)` | `String(n).padStart(5)` |
| C | `printf("%d\n", n)` | `printf("%d", n)` | `printf("%5d\n", n)` |
| C++ | `std::cout << x << "\n"` | `std::cout << x` | `std::setw(5)` |

## 입력

| 언어 | 한 줄 | 숫자 하나 | 끝까지 모두 |
|---|---|---|---|
| Kotlin | `readln()` | `readln().toInt()` | `generateSequence(::readLine)` |
| Java | `reader.readLine()` | `scanner.nextInt()` | `reader.lines()` |
| Go | `scanner.Scan()`, `scanner.Text()` | `fmt.Scan(&n)` | `for scanner.Scan() { }` |
| Python | `input()` | `int(input())` | `sys.stdin.read()`, `for line in sys.stdin:` |
| TypeScript, JavaScript | 아래 참고 | `Number(줄)` | `fs.readFileSync(0, "utf8")` |
| C | `fgets(buf, sizeof buf, stdin)` | `scanf("%d", &n)` | `while (scanf(…) == 1)` |
| C++ | `std::getline(std::cin, line)` | `std::cin >> n` | `while (std::cin >> n)` |

TypeScript와 JavaScript(Node.js)는 한 번에 모두 읽은 뒤 `split("\n")`으로 나누는 방법이 가장 간단합니다.

## 형식 기호

| 기호 | 뜻 | 예 |
|---|---|---|
| `%d` | 정수 | `42` |
| `%5d` | 5칸 오른쪽 맞춤 | `   42` |
| `%05d` | 빈칸을 0으로 | `00042` |
| `%.2f` | 소수 둘째 자리 | `3.14` |
| `%s`, `%-8s` | 문자열, 8칸 왼쪽 맞춤 | `kim     ` |

C, Go, Java, Kotlin이 같은 기호를 씁니다. Python의 f-string은 `%` 대신 콜론 뒤에 `5d`, `05d`, `.2f`처럼 씁니다.

## 자주 하는 실수

- **읽은 값은 문자열입니다.** Python, JavaScript, TypeScript, Kotlin은 숫자로 바꾼 뒤 계산해야 합니다.
- **입력이 많으면 읽는 방법이 속도를 정합니다.** Java의 `Scanner`, Python의 `input()`은 느립니다. `BufferedReader`, `sys.stdin`을 씁니다.
- **Kotlin의 `readLine()`은 입력이 끝나면 `null`입니다.** `readln()`은 예외를 던집니다.
- **Java에서 `nextInt()` 다음에 `nextLine()`을 부르면 빈 줄이 나옵니다.** 숫자 뒤의 줄바꿈이 남아 있기 때문입니다.
- **Go의 `Println`은 값 사이에 공백을 넣고, `Print`는 문자열 사이에 넣지 않습니다.**
- **JavaScript, TypeScript에서 마지막 줄바꿈 때문에 빈 줄이 하나 더 생깁니다.** `trim()`한 뒤 나눕니다.
- **C의 `scanf`에는 주소를 넘깁니다.** `scanf("%d", &n)`에서 `&`를 빼면 프로그램이 죽습니다.
- **C의 `scanf("%s", buf)`는 넘칠 수 있습니다.** 크기를 적거나(`%15s`) `fgets`를 씁니다.
- **C++의 `std::endl`은 매번 화면에 바로 내보내서 느립니다.** 줄바꿈만 필요하면 `"\n"`을 씁니다.
