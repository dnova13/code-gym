package main

import "fmt"

func order(n int, rules [][]int) []int {
	waiting := make([][]int, n) // 그것을 기다리는 일들
	left := make([]int, n)      // 앞에 남은 일의 수
	for _, rule := range rules {
		waiting[rule[0]] = append(waiting[rule[0]], rule[1])
		left[rule[1]]++
	}
	var order []int // 큐로도 쓴다
	for i, count := range left {
		if count == 0 {
			order = append(order, i)
		}
	}
	for i := 0; i < len(order); i++ {
		for _, next := range waiting[order[i]] {
			if left[next]--; left[next] == 0 {
				order = append(order, next)
			}
		}
	}
	return order // n개보다 적으면 고리가 있다
}

func main() {
	fmt.Println(order(4, [][]int{{0, 1}, {0, 2}, {1, 3}, {2, 3}}))
}
