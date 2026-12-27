package main

import (
	"fmt"
	"strconv"
)

func main() {
	n, err := strconv.Atoi("42") // 문자열 → 정수, 에러를 함께 반환
	if err != nil {
		fmt.Println("변환 실패:", err)
		return
	}
	d := float64(n)      // 정수 → 실수 (자동 변환 없음)
	s := strconv.Itoa(n) // 정수 → 문자열

	var any interface{} = "hello"
	text, ok := any.(string) // 타입 단언, ok로 성공 여부 확인

	fmt.Println(n, d, s, text, ok)
}
