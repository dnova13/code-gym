package main

import "fmt"

func firstRepeat(a []int) int {
	seen := map[int]bool{}
	for _, x := range a {
		if seen[x] { // 없는 키는 false
			return x
		}
		seen[x] = true
	}
	return -1
}

func main() {
	fmt.Println(firstRepeat([]int{3, 8, 5, 8, 3}))
	fmt.Println(firstRepeat([]int{1, 2, 3}))
}
