package main

import "fmt"

func visitOrder(n int, edges [][]int) []int {
	near := make([][]int, n) // 점마다 이웃 목록
	for _, e := range edges {
		near[e[0]] = append(near[e[0]], e[1])
		near[e[1]] = append(near[e[1]], e[0])
	}
	seen := make([]bool, n)
	seen[0] = true
	queue := []int{0}
	for i := 0; i < len(queue); i++ { // 도는 동안 뒤에 계속 붙는다
		for _, to := range near[queue[i]] {
			if !seen[to] {
				seen[to] = true // 넣을 때 표시한다
				queue = append(queue, to)
			}
		}
	}
	return queue
}

func main() {
	fmt.Println(visitOrder(5, [][]int{{0, 1}, {0, 2}, {1, 3}, {2, 4}}))
}
