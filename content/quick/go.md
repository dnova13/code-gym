## 변수·문자열·흐름

```go run
package main

import (
	"fmt"
	"strings"
)

func divmod(a, b int) (int, int) { return a / b, a % b } // 여러 값을 돌려준다

func main() {
	const fixed = 1
	count := 0 // 함수 안에서만. 안 쓰는 변수는 컴파일 에러
	for i := 1; i <= 3; i++ { // 반복문은 for 하나뿐
		count += i
	}
	for count > 5 { // while처럼
		count--
	}
	switch { // break를 안 써도 된다
	case count >= 5:
		fmt.Println("5 이상")
	default:
		fmt.Println("5 미만")
	}
	q, r := divmod(7, 2)
	fmt.Println(q, r, strings.ToUpper("go"), strings.Split("a,b", ","))
	s := "한글"
	fmt.Println(len(s), len([]rune(s))) // 바이트 수 6, 글자 수 2
}
```

## 슬라이스·맵·구조체

```go run
package main

import (
	"fmt"
	"slices"
)

type Account struct { // 클래스가 없다. 구조체 + 메서드
	Owner   string // 대문자로 시작하면 공개
	balance int
}

func (a *Account) Deposit(n int) { a.balance += n } // 값을 고치려면 포인터

func main() {
	nums := []int{3, 1}
	nums = append(nums, 2) // 결과를 다시 받는다
	slices.Sort(nums)
	ages := map[string]int{"kim": 20}
	ages["lee"]++ // 없으면 0에서 시작
	age, ok := ages["park"]
	fmt.Println(nums, ages, age, ok)
	for i, n := range nums { // 자리와 값
		fmt.Print(i, ":", n, " ")
	}
	acc := &Account{Owner: "민수"}
	acc.Deposit(100)
	fmt.Println(acc.Owner, acc.balance)
}
```

## nil과 에러

```go run
package main

import (
	"errors"
	"fmt"
)

var ErrEmpty = errors.New("비어 있음")

func first(s []string) (string, error) { // 예외 대신 에러를 돌려준다
	if len(s) == 0 {
		return "", fmt.Errorf("first: %w", ErrEmpty) // %w로 감싼다
	}
	return s[0], nil
}

func main() {
	if _, err := first(nil); err != nil {
		fmt.Println(err, errors.Is(err, ErrEmpty))
	}
	var p *int // 포인터, 슬라이스, 맵의 처음 값은 nil
	if p == nil {
		fmt.Println("nil이면 쓰기 전에 확인")
	}
}
```

## 타입 변환과 익명 함수

```go run
package main

import (
	"fmt"
	"strconv"
)

func main() {
	// 타입 변환: 에러를 함께 돌려받는다
	n, err := strconv.Atoi("42")
	s := strconv.Itoa(n)   // string(n)이 아니다
	d := float64(n)        // 자동으로 안 바뀐다
	var v any = "go"
	text, ok := v.(string) // 타입 단언

	// 익명 함수: 화살표가 없고 return을 쓴다
	add := func(a, b int) int { return a + b }
	defer func() { fmt.Println("끝") }() // 마지막 ()를 빼먹지 않기

	fmt.Println(n, err, s, d, text, ok, add(1, 2))
}
```
