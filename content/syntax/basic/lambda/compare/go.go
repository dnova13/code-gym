package main

import (
	"fmt"
	"slices"
)

func main() {
	add := func(a, b int) int { return a + b } // 화살표가 없고 return을 써야 한다
	fmt.Println(add(2, 3))

	nums := []int{3, 1, 2}
	slices.SortFunc(nums, func(a, b int) int { return b - a })
	fmt.Println(nums)

	count := 0
	func() { count += 10 }() // 만들자마자 실행
	fmt.Println(count)
}
