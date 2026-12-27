**글자를 이어 놓은 값.** 붙이기, 자르기, 찾기, 바꾸기가 거의 전부입니다.

## 언제 쓰나

- 값을 섞어 문장을 만들 때
- 입력을 쉼표나 공백으로 나눌 때
- 앞뒤 공백을 지우거나 대소문자를 맞출 때

## 값 끼워 넣기

| 언어 | 문법 | 소수 둘째 자리까지 |
|---|---|---|
| Kotlin | `"$name님 ${n + 1}개"` | `"%.2f".format(x)` |
| Java | `name + "님"` 또는 `"%s님".formatted(name)` | `String.format("%.2f", x)` |
| Go | `fmt.Sprintf("%s님 %d개", name, n)` | `fmt.Sprintf("%.2f", x)` |
| Python | `f"{name}님 {n + 1}개"` | `f"{x:.2f}"` |
| TypeScript, JavaScript | `` `${name}님 ${n + 1}개` `` | `x.toFixed(2)` |
| C | `snprintf(buf, sizeof buf, "%s님", name)` | `"%.2f"` |
| C++ | `name + "님 " + std::to_string(n)` | `std::fixed << std::setprecision(2)` |

## 자주 쓰는 기능

| 언어 | 길이 | 자르기 (앞 3글자) | 나누기 | 합치기 |
|---|---|---|---|---|
| Kotlin | `s.length` | `s.substring(0, 3)`, `s.take(3)` | `s.split(",")` | `list.joinToString(",")` |
| Java | `s.length()` | `s.substring(0, 3)` | `s.split(",")` | `String.join(",", list)` |
| Go | `len(s)` (바이트) | `s[:3]` (바이트) | `strings.Split(s, ",")` | `strings.Join(list, ",")` |
| Python | `len(s)` | `s[:3]` | `s.split(",")` | `",".join(list)` |
| TypeScript, JavaScript | `s.length` | `s.slice(0, 3)` | `s.split(",")` | `list.join(",")` |
| C | `strlen(s)` (바이트) | `"%.3s"`로 출력하거나 `memcpy` | `strtok` | 직접 이어 붙임 |
| C++ | `s.size()` (바이트) | `s.substr(0, 3)` | `std::getline(stream, part, ',')` | 반복문으로 직접 |

| 언어 | 찾기 | 바꾸기 | 앞뒤 공백 지우기 | 대문자 |
|---|---|---|---|---|
| Kotlin | `"a" in s` | `s.replace("a", "b")` | `s.trim()` | `s.uppercase()` |
| Java | `s.contains("a")` | `s.replace("a", "b")` | `s.strip()` | `s.toUpperCase()` |
| Go | `strings.Contains(s, "a")` | `strings.ReplaceAll(s, "a", "b")` | `strings.TrimSpace(s)` | `strings.ToUpper(s)` |
| Python | `"a" in s` | `s.replace("a", "b")` | `s.strip()` | `s.upper()` |
| TypeScript, JavaScript | `s.includes("a")` | `s.replaceAll("a", "b")` | `s.trim()` | `s.toUpperCase()` |
| C | `strstr(s, "a")` | 직접 구현 | 직접 구현 | 글자마다 `toupper` |
| C++ | `s.find("a") != std::string::npos` | 찾아서 `s.replace(pos, len, ...)` | 직접 구현 | 글자마다 `std::toupper` |

## 자주 하는 실수

- **Kotlin, Java, Go, Python, JavaScript, TypeScript의 문자열은 바꿀 수 없습니다.** `s.trim()`은 새 문자열을 돌려줄 뿐입니다. 결과를 다시 담아야 합니다.
- **Java의 `==`는 문자열 내용을 비교하지 않습니다.** `equals`를 씁니다. Kotlin의 `==`는 내용을 비교합니다.
- **반복문에서 계속 더하면 느립니다.** 매번 새 문자열을 만듭니다. 많이 이을 때는 `StringBuilder`(Java, Kotlin), `strings.Builder`(Go), `join`(Python, JavaScript)을 씁니다.
- **Go의 `s[0]`은 글자가 아니라 바이트입니다.** 한글을 다루려면 `[]rune(s)`로 바꾸거나 `for _, r := range s`로 돕니다.
- **JavaScript, TypeScript의 `replace`는 문자열을 넣으면 첫 번째 하나만 바꿉니다.** 모두 바꾸려면 `replaceAll`을 씁니다.
- **Python의 `join`은 구분자가 앞에 옵니다.** 리스트가 아니라 문자열의 메서드입니다.
- **C는 `==`로 문자열을 비교할 수 없습니다.** 주소를 비교하기 때문입니다. `strcmp(a, b) == 0`을 씁니다.
- **C는 문자열 끝의 `'\0'` 자리까지 배열 크기에 넣어야 합니다.** 5글자를 담으려면 6칸이 필요합니다.
- **C++의 `find`는 못 찾으면 `-1`이 아니라 `std::string::npos`를 돌려줍니다.** 아주 큰 수라서 `if (s.find("a"))`는 틀린 조건입니다.
