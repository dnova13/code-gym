package main

import "fmt"

func subsetSum(a []int, target int) int {
	count := 0
	for mask := range 1 << len(a) { // 모든 부분집합
		sum := 0
		for i, x := range a {
			if mask>>i&1 == 1 {
				sum += x
			}
		}
		if sum == target {
			count++
		}
	}
	return count
}

func main() {
	fmt.Println(subsetSum([]int{3, 1, 4, 2}, 5))
}
