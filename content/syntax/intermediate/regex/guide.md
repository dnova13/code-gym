**글자의 모양을 짧은 기호로 적어 찾고, 꺼내고, 바꾸는 것.** 기호는 거의 모든 언어가 같고, 부르는 함수만 다릅니다.

## 기호

| 기호 | 뜻 | 예 |
|---|---|---|
| `\d` `\w` `\s` | 숫자, 글자·숫자·`_`, 공백 | `\d\d`는 `42` |
| `.` | 아무 글자 하나 | `a.c`는 `abc`, `a-c` |
| `[abc]` `[^abc]` | 이 중 하나, 이것만 빼고 | `[a-z]`는 소문자 하나 |
| `*` `+` `?` | 0번 이상, 1번 이상, 있거나 없거나 | `\d+`는 `7`, `2026` |
| `{3}` `{2,4}` | 3번, 2~4번 | `\d{4}`는 `2026` |
| `^` `$` | 처음, 끝 | `^\d+$`는 모두 숫자 |
| `( )` | 묶기. 따로 꺼낼 수 있음 | `(\d+)원` |
| `a\|b` | a 또는 b | `jpg\|png` |
| `\.` | 기호를 글자 그대로 | `3\.14` |

## 언어별 함수

| 언어 | 있는지 | 모두 찾기 | 바꾸기 |
|---|---|---|---|
| Kotlin | `r.matches(s)`, `r.containsMatchIn(s)` | `r.findAll(s)` | `s.replace(r, "x")` |
| Java | `s.matches("…")`, `p.matcher(s).find()` | `p.matcher(s).results()` | `s.replaceAll("…", "x")` |
| Go | `r.MatchString(s)` | `r.FindAllString(s, -1)` | `r.ReplaceAllString(s, "x")` |
| Python | `re.fullmatch(p, s)`, `re.search(p, s)` | `re.findall(p, s)` | `re.sub(p, "x", s)` |
| TypeScript, JavaScript | `r.test(s)` | `s.matchAll(/…/g)` | `s.replace(/…/g, "x")` |
| C | `regexec(&r, s, …)` | 직접 반복 | 없음 |
| C++ | `std::regex_match`, `std::regex_search` | `std::sregex_iterator` | `std::regex_replace` |

## 패턴을 적는 문자열

역슬래시(`\`)는 보통 문자열에서도 특별한 글자라서, 그대로 적는 문법을 쓰는 것이 편합니다.

| 언어 | 그대로 적기 |
|---|---|
| Kotlin | `Regex("""\d+""")` |
| Java | 없음. `"\\d+"`처럼 두 번 |
| Go | `` regexp.MustCompile(`\d+`) `` |
| Python | `r"\d+"` |
| TypeScript, JavaScript | `/\d+/` |
| C | 없음. `\d` 대신 `[0-9]`를 씀 |
| C++ | `std::regex(R"(\d+)")` |

## 욕심쟁이와 게으름뱅이

`*`와 `+`는 **되도록 길게** 잡습니다. 뒤에 `?`를 붙이면 되도록 짧게 잡습니다.

```steps
- { cells: ["<b>", "하나", "</b>", "와", "<b>", "둘", "</b>"], active: [0, 1, 2, 3, 4, 5, 6], text: "<.+> 은 첫 < 부터 마지막 > 까지 통째로 잡습니다." }
- { cells: ["<b>", "하나", "</b>", "와", "<b>", "둘", "</b>"], active: [0], text: "<.+?> 은 처음 만나는 > 에서 멈춥니다. <[^>]+> 로 적어도 같고 더 빠릅니다." }
```

## 자주 하는 실수

- **`.`은 점이 아니라 아무 글자입니다.** 점은 `\.`입니다.
- **일부만 맞아도 참인 함수가 많습니다.** 전체를 검사하려면 `^`와 `$`로 감쌉니다.
- **HTML이나 JSON을 정규식으로 해석하지 않습니다.** 안에 또 안이 있는 모양은 정규식으로 다룰 수 없습니다.
- **Java의 `matches`는 전체가 맞아야 참입니다.** 일부를 찾으려면 `find`입니다.
- **Kotlin의 `matches`도 전체가 맞아야 참입니다.** 일부는 `containsMatchIn`입니다.
- **Go의 정규식에는 앞뒤를 살피는 `(?=…)`가 없습니다.** 대신 아무리 나쁜 패턴도 느려지지 않습니다.
- **Python의 `re.match`는 처음부터만 봅니다.** 끝까지 맞는지는 `fullmatch`입니다.
- **JavaScript, TypeScript에서 `g`가 없으면 처음 하나만 바꿉니다.**
- **JavaScript, TypeScript에서 `g`가 붙은 정규식을 변수에 두고 `test`를 여러 번 부르면 결과가 번갈아 바뀝니다.** 지난번에 멈춘 곳을 기억하기 때문입니다.
- **C의 `regcomp`에 `REG_EXTENDED`를 주지 않으면 `+`와 `( )`가 보통 글자가 됩니다.** 다 쓰면 `regfree`로 풉니다.
- **C++의 `std::regex`는 만들 때 비쌉니다.** 반복문 밖에서 한 번만 만듭니다.
