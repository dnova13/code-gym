package main

import (
	"container/heap"
	"fmt"
)

// 다섯 가지 메서드를 직접 만들어야 한다
type IntHeap []int

func (h IntHeap) Len() int           { return len(h) }
func (h IntHeap) Less(i, j int) bool { return h[i] < h[j] } // >로 바꾸면 최대 힙
func (h IntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *IntHeap) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

func main() {
	h := &IntHeap{5, 1, 3}
	heap.Init(h)
	heap.Push(h, 2) // h.Push가 아니라 heap.Push
	fmt.Println((*h)[0])
	for h.Len() > 0 {
		fmt.Print(heap.Pop(h), " ")
	}
	fmt.Println()
}
