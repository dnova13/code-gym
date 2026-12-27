package main

import (
	"bufio"
	"fmt"
	"os"
)

func bestXor(a []int) int {
	// <solve> return -1
	next := make([][2]int, 1, 30*len(a)+1) // next[노드][비트]: 아래 노드의 번호. 0은 없음
	best := 0
	for _, x := range a {
		node := 0
		for bit := ⟦29⟧; bit >= 0; bit-- { // 넣기
			mine := x >> bit & 1
			if next[node][mine] == 0 {
				next[node][mine] = ⟦len(next)⟧
				next = append(next, [2]int{})
			}
			node = next[node][mine]
		}
		node = 0
		value := 0
		for bit := 29; bit >= 0; bit-- { // 다른 비트 쪽으로 내려가기
			mine := x >> bit & 1
			if other := next[node][⟦1-mine⟧]; other != 0 {
				value |= ⟦1 << bit⟧
				node = other
			} else {
				node = ⟦next[node][mine]⟧
			}
		}
		best = max(best, value)
	}
	return best
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	a := make([]int, n)
	for i := range a {
		fmt.Fscan(in, &a[i])
	}
	fmt.Println(bestXor(a))
}
