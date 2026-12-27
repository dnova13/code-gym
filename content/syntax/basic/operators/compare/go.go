package main

import (
	"fmt"
	"math"
)

func main() {
	fmt.Println(7/2, 7/2.0, 7%3, -7%3)
	fmt.Println(math.Pow(2, 3))

	n := 5
	label := "홀수" // 삼항 연산자가 없어서 기본값을 두고 바꾼다
	if n%2 == 0 {
		label = "짝수"
	}
	fmt.Println(label, n >= 1 && n <= 10)

	n++              // 문장으로만 쓸 수 있다
	fmt.Println(n, 5&3, 1<<4)
	fmt.Println(min(3, 1, 2), max(3, 1, 2))
}
