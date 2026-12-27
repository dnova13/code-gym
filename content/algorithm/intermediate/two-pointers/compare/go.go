package main

import "fmt"

func maxWindow(a []int, k int) int {
	sum := 0
	for _, x := range a[:k] {
		sum += x
	}
	best := sum
	for r := k; r < len(a); r++ {
		sum += a[r] - a[r-k] // 새 값을 넣고 맨 왼쪽을 뺀다
		best = max(best, sum)
	}
	return best
}

func main() {
	fmt.Println(maxWindow([]int{1, 5, 2, 7, 3}, 2))
}
