package main

import (
	"container/heap"
	"fmt"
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

func distances(n int, roads [][]int) []int {
	near := make([][]Item, n)
	for _, road := range roads {
		near[road[0]] = append(near[road[0]], Item{road[2], road[1]})
	}
	dist := make([]int, n)
	for i := range dist {
		dist[i] = 1 << 60
	}
	dist[0] = 0
	queue := &Items{{0, 0}}
	for queue.Len() > 0 {
		now := heap.Pop(queue).(Item)
		if now.cost > dist[now.at] { // 낡은 것은 버린다
			continue
		}
		for _, next := range near[now.at] {
			if cost := now.cost + next.cost; cost < dist[next.at] {
				dist[next.at] = cost
				heap.Push(queue, Item{cost, next.at})
			}
		}
	}
	return dist
}

func main() {
	fmt.Println(distances(4, [][]int{{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 5}}))
}
