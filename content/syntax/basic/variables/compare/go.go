package main

import "fmt"

const maxRetry = 3 // 컴파일할 때 정해지는 상수

func main() {
	name := "kim" // 타입을 추론하며 선언
	var count int // 값을 안 주면 0
	count += 1

	var price float64 = 9.5 // 타입을 직접 적기
	a, b := 1, 2            // 여러 개 한 번에
	a, b = b, a             // 값 바꾸기

	fmt.Println(name, count, price, a, b, maxRetry)
}
