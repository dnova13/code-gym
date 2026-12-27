**날짜를 더하고, 비교하고, 글자로 바꾸는 것.** 달마다 날수가 다르고 나라마다 시각이 달라서, 직접 계산하지 말고 도구를 씁니다.

## 네 가지를 구분하기

| 이름 | 뜻 | 예 |
|---|---|---|
| 날짜 | 달력의 하루. 시각이 없음 | 생일, 마감일 |
| 날짜와 시각 | 벽시계의 값. 어느 나라인지 모름 | 알람 7시 |
| 순간 | 전 세계가 같은 한 시점 | 로그, 결제 시각 |
| 기간 | 얼마나 긴지 | 3일, 90분 |

저장할 때는 **순간**을 UTC로 저장하고, 보여 줄 때만 그 나라의 시각으로 바꿉니다.

## 언어별 도구

| 언어 | 날짜 | 순간 | 기간 |
|---|---|---|---|
| Kotlin, Java | `LocalDate` | `Instant`, `ZonedDateTime` | `Period`, `Duration` |
| Go | `time.Time` 하나로 모두 | `time.Now()` | `time.Duration` |
| Python | `date` | `datetime.now(timezone.utc)` | `timedelta` |
| TypeScript, JavaScript | `Date` 하나로 모두 | `new Date()` | 밀리초(숫자) |
| C | `struct tm` | `time_t` | 초(숫자) |
| C++ | `year_month_day` | `system_clock::now()` | `days`, `hours`, `minutes` |

## 만들기와 더하기

| 언어 | 2026년 1월 30일 | 3일 뒤 |
|---|---|---|
| Kotlin, Java | `LocalDate.of(2026, 1, 30)` | `d.plusDays(3)` |
| Go | `time.Date(2026, 1, 30, 0, 0, 0, 0, time.UTC)` | `d.AddDate(0, 0, 3)` |
| Python | `date(2026, 1, 30)` | `d + timedelta(days=3)` |
| TypeScript, JavaScript | `new Date(Date.UTC(2026, 0, 30))` | `d.setUTCDate(d.getUTCDate() + 3)` |
| C | `tm.tm_year = 126; tm.tm_mon = 0; tm.tm_mday = 30;` | `tm.tm_mday += 3; mktime(&tm);` |
| C++ | `2026y / January / 30` | `sys_days{d} + days{3}` |

## 글자로 바꾸고 다시 읽기

| 언어 | 글자로 | 글자에서 |
|---|---|---|
| Kotlin, Java | `d.format(DateTimeFormatter.ofPattern("yyyy-MM-dd"))` | `LocalDate.parse(s)` |
| Go | `d.Format("2006-01-02")` | `time.Parse("2006-01-02", s)` |
| Python | `d.strftime("%Y-%m-%d")` | `datetime.strptime(s, "%Y-%m-%d")` |
| TypeScript, JavaScript | `d.toISOString().slice(0, 10)` | `new Date(s)` |
| C | `strftime(buf, sizeof buf, "%Y-%m-%d", &tm)` | `sscanf(s, "%d-%d-%d", …)` |
| C++ | `std::format("{:%Y-%m-%d}", d)` | `std::chrono::from_stream(…)` |

주고받을 때는 `2026-01-30T09:00:00Z`처럼 **ISO 8601** 모양을 씁니다. 끝의 `Z`가 UTC라는 표시입니다. 글자 그대로 정렬해도 시간 순서가 됩니다.

## 자주 하는 실수

- **한 달을 30일로, 하루를 86400초로 계산합니다.** 서머타임이 있는 나라에서는 하루가 23시간이나 25시간일 때가 있습니다.
- **1월 31일의 한 달 뒤는 언어마다 다릅니다.** 2월 마지막 날로 맞추는 언어도 있고, 3월로 넘어가는 언어도 있습니다.
- **Kotlin, Java에서 `d.plusDays(3)`은 `d`를 바꾸지 않습니다.** 결과를 받아야 합니다.
- **Kotlin, Java에서 `mm`은 분, `MM`이 달입니다.** `YYYY`는 해가 아니라 주 기준 연도라서 연말에 틀립니다.
- **Go의 형식은 기호가 아니라 정해진 날짜(2006년 1월 2일 15시 4분 5초)로 적습니다.**
- **Python에서 `%m`은 달, `%M`은 분입니다.**
- **Python에서 시간대가 있는 값과 없는 값은 비교할 수 없습니다.** `TypeError`가 납니다.
- **JavaScript, TypeScript의 달은 0부터 시작합니다.** `new Date(2026, 1, 1)`은 2월 1일입니다.
- **JavaScript, TypeScript에서 `new Date("2026-01-30")`은 UTC로, `new Date("2026-01-30T00:00")`은 내 컴퓨터의 시각으로 읽습니다.**
- **C의 `tm_mon`은 0부터, `tm_year`는 1900을 뺀 값입니다.**
- **C++에서 `year_month_day`에는 날을 바로 더할 수 없습니다.** `sys_days`로 바꿔 더합니다.
