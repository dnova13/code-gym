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

func deliveryTimes(n int, roads [][]int) []int {
	// <solve> _ = heap.Init
	// <solve> return nil
	const far = 1 << 60
	near := make([][]Item, n) // Item{시간, 마을}
	for _, road := range roads {
		a, b, time := road[0], road[1], road[2]
		near[a] = append(near[a], Item{time, b})
		near[b] = append(near[b], ⟦Item{time, a}⟧)
	}
	dist := make([]int, n)
	for i := range dist {
		dist[i] = far
	}
	dist[0] = 0
	queue := &Items{{0, 0}}
	for queue.Len() > 0 {
		now := heap.⟦Pop⟧(queue).(Item)
		if ⟦now.cost > dist[now.at]⟧ { // 낡은 것은 버린다
			continue
		}
		for _, next := range near[now.at] {
			time := now.cost + next.cost
			if ⟦time < dist[next.at]⟧ {
				dist[next.at] = time
				heap.⟦Push⟧(queue, Item{time, next.at})
			}
		}
	}
	for i := range dist {
		if dist[i] == far {
			dist[i] = -1
		}
	}
	return dist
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
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range deliveryTimes(n, roads) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
