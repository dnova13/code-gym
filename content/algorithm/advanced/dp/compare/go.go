package main

import "fmt"

func stairs(n int) int {
	ways := make([]int, n+1) // ways[i]: i칸을 오르는 방법의 수
	ways[0] = 1
	for i := 1; i <= n; i++ {
		ways[i] = ways[i-1] // 마지막에 한 칸
		if i >= 2 {
			ways[i] += ways[i-2] // 마지막에 두 칸
		}
	}
	return ways[n]
}

func main() {
	fmt.Println(stairs(10))
}
