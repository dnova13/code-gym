package main

import (
	"fmt"
	"slices"
	"sort"
)

func main() {
	nums := []int{1, 3, 5, 7}
	fmt.Println(slices.BinarySearch(nums, 5)) // 위치, 찾았는지
	fmt.Println(slices.BinarySearch(nums, 4)) // 들어갈 위치, false

	// 조건을 처음 만족하는 위치
	fmt.Println(sort.Search(100, func(x int) bool { return x*x >= 50 }))
}
