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

func topK(nums []int, k int) []int {
	h := &IntHeap{}
	// <solve> heap.Init(h)
	for _, n := range nums {
		heap.⟦Push⟧(h, n)
		if h.Len() > ⟦k⟧ {
			heap.⟦Pop⟧(h)
		}
	}
	// <end>
	result := make([]int, h.Len())
	for i := len(result) - 1; i >= 0; i-- { // 작은 것부터 나오므로 뒤에서부터 채운다
		result[i] = heap.Pop(h).(int)
	}
	return result
}

func main() {
	in := bufio.NewReaderSize(os.Stdin, 1<<20)
	var n, k int
	fmt.Fscan(in, &n, &k)
	nums := make([]int, n)
	for i := range nums {
		fmt.Fscan(in, &nums[i])
	}
	for _, x := range topK(nums, k) {
		fmt.Print(x, " ")
	}
	fmt.Println()
}
