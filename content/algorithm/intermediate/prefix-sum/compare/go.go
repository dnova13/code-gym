package main

import "fmt"

func countSum(a []int, k int) int {
	seen := map[int]int{0: 1} // 맨 앞의 0도 한 번 나온 것이다
	sum, count := 0, 0
	for _, x := range a {
		sum += x
		count += seen[sum-k] // sum - 앞의 합 = k
		seen[sum]++
	}
	return count
}

func main() {
	fmt.Println(countSum([]int{1, 2, -1, 1, 2}, 3))
}
