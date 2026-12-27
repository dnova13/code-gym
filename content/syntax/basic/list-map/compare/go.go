package main

import (
	"fmt"
	"maps"
	"slices"
)

func main() {
	nums := []int{3, 1}
	nums = append(nums, 2) // 결과를 다시 담는다
	slices.Sort(nums)
	fmt.Println(nums, nums[0], nums[1:], len(nums), slices.Contains(nums, 2))

	ages := map[string]int{"kim": 20}
	ages["lee"] = 30
	age, ok := ages["park"] // 없으면 0과 false
	fmt.Println(ages["kim"], age, ok)
	delete(ages, "kim")

	count := map[rune]int{}
	for _, ch := range "hello" {
		count[ch]++ // 없는 키는 0에서 시작
	}
	for _, ch := range slices.Sorted(maps.Keys(count)) { // 순서가 필요하면 키를 정렬
		fmt.Print(string(ch), count[ch], " ")
	}
	fmt.Println()
}
