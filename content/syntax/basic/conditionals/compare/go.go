package main

import (
	"fmt"
	"strconv"
)

func main() {
	score := 85
	switch { // 비교할 값 없이 조건만 나열
	case score >= 90:
		fmt.Println("A")
	case score >= 80:
		fmt.Println("B")
	default:
		fmt.Println("C")
	}

	day := "토"
	switch day {
	case "토", "일":
		fmt.Println("주말")
	default:
		fmt.Println("평일")
	}

	// 조건 앞에서 변수를 만들면 if 안에서만 쓸 수 있다
	if n, err := strconv.Atoi("42"); err == nil && n > 10 {
		fmt.Println("큰 수", n)
	}
}
