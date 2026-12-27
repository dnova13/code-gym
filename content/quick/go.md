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

> 지금은 준비된 핵심 주제만 담았습니다. 주제가 늘어나면 이 요약도 함께 늘어납니다.
