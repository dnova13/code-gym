package main

import (
	"bufio"
	"container/heap"
	"fmt"
	"os"
)

type Item struct{ cost, at int }

// Items는 비용이 가장 작은 것부터 꺼내는 힙. container/heap이 요구하는 다섯 메서드를 채운다
type Items []Item

func (h Items) Len() int           { return len(h) }
func (h Items) Less(i, j int) bool { return h[i].cost < h[j].cost }
func (h Items) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *Items) Push(x any)        { *h = append(*h, x.(Item)) }
func (h *Items) Pop() any {
	last := (*h)[len(*h)-1]
	*h = (*h)[:len(*h)-1]
	return last
}

func cheapestWalk(h int, w int, g [][]int) int {
	// <solve> _ = heap.Init
	// <solve> return -1
	dist := make([]int, h*w)
	for i := range dist {
		dist[i] = 1 << 60
	}
	dist[0] = ⟦g[0][0]⟧
	queue := &Items{{dist[0], 0}}
	for queue.Len() > 0 {
		now := heap.Pop(queue).(Item)
		if ⟦now.cost > dist[now.at]⟧ {
			continue
		}
		for _, way := range [][2]int{{0, 1}, {1, 0}, {0, -1}, {-1, 0}} {
			y, x := now.at/w+way[0], now.at%w+way[1]
			if y < 0 || y >= h || x < 0 || x >= w {
				continue
			}
			to, next := ⟦y*w+x⟧, ⟦now.cost+g[y][x]⟧
			if next < dist[to] {
				dist[to] = next
				heap.Push(queue, ⟦Item{next, to}⟧)
			}
		}
	}
	return dist[h*w-1]
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var h int
	fmt.Fscan(in, &h)
	var w int
	fmt.Fscan(in, &w)
	g := make([][]int, h)
	for i := range g {
		g[i] = make([]int, w)
		for j := range g[i] {
			fmt.Fscan(in, &g[i][j])
		}
	}
	fmt.Println(cheapestWalk(h, w, g))
}
