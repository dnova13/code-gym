package main

import (
	"bufio"
	"container/heap"
	"fmt"
	"os"
)

type IntHeap []int

func (h IntHeap) Len() int           { return len(h) }
func (h IntHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *IntHeap) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

func mergeCost(sizes []int) int {
	h := IntHeap(sizes)
	heap.Init(&h)
	cost := 0
	// <solve> cost = -1
	for h.Len() > ⟦1⟧ {
		sum := heap.Pop(&h).(int) + heap.Pop(&h).(int)
		cost += sum
		⟦heap.Push(&h, sum)⟧
	}
	// <end>
	return cost
}

func main() {
	in := bufio.NewReaderSize(os.Stdin, 1<<20)
	var n int
	fmt.Fscan(in, &n)
	sizes := make([]int, n)
	for i := range sizes {
		fmt.Fscan(in, &sizes[i])
	}
	fmt.Println(mergeCost(sizes))
}
