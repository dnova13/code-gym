package main

import (
	"fmt"
	"slices"
)

func longestGrowth(a []int) int {
	dp := make([]int, len(a)) // dp[i]: a[i]로 끝나는 가장 긴 길이
	for i, x := range a {
		dp[i] = 1 // 나 혼자
		for j, y := range a[:i] { // 앞에 있는 더 작은 값 뒤에 붙는다
			if y < x {
				dp[i] = max(dp[i], dp[j]+1)
			}
		}
	}
	return slices.Max(dp)
}

func main() {
	a := []int{3, 1, 4, 1, 5, 9, 2, 6}
	fmt.Println(longestGrowth(a))
}
