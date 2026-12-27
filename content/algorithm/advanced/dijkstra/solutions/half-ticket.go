package main

import (
	"bufio"
	"fmt"
	"math"
	"os"
)

func cheapestTrip(n int, roads [][]int) int {
	// <solve> _ = math.MaxInt
	// <solve> return -1
	// 자리 번호 = 도시 * 2 + 할인권을 썼나(0, 1)
	type road struct{ to, cost int }
	graph := make([][]road, n)
	for _, r := range roads {
		a, b := r[0]-1, r[1]-1
		graph[a] = append(graph[a], road{b, r[2]})
		graph[b] = append(graph[b], road{a, r[2]})
	}
	dist, done := make([]int, 2*n), make([]bool, 2*n)
	for i := range dist {
		dist[i] = math.MaxInt
	}
	dist[0] = 0
	for {
		now := -1 // 아직 안 정한 자리 중 가장 가까운 곳
		for i, d := range dist {
			if !done[i] && d != math.MaxInt && (now < 0 || d < dist[now]) {
				now = i
			}
		}
		if now < 0 {
			break
		}
		done[now] = true
		used := now % 2
		for _, r := range graph[now/2] {
			keep := ⟦r.to*2 + used⟧ // 할인권을 쓰지 않고 간다
			dist[keep] = min(dist[keep], dist[now]+r.cost)
			if ⟦used == 0⟧ { // 여기서 쓴다
				use := ⟦r.to*2 + 1⟧
				dist[use] = min(dist[use], dist[now]+⟦r.cost/2⟧)
			}
		}
	}
	if best := min(dist[2*n-2], dist[2*n-1]); best != math.MaxInt {
		return best
	}
	return -1
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var m int
	fmt.Fscan(in, &m)
	roads := make([][]int, m)
	for i := range roads {
		roads[i] = make([]int, 3)
		for j := range roads[i] {
			fmt.Fscan(in, &roads[i][j])
		}
	}
	fmt.Println(cheapestTrip(n, roads))
}
