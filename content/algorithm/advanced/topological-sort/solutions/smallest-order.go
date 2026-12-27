package main

import (
	"bufio"
	"container/heap"
	"fmt"
	"os"
	"sort"
)

// Numbers는 가장 작은 수부터 꺼내는 힙. container/heap이 요구하는 다섯 메서드를 채운다
type Numbers struct{ sort.IntSlice }

func (h *Numbers) Push(x any) { h.IntSlice = append(h.IntSlice, x.(int)) }
func (h *Numbers) Pop() any {
	last := h.IntSlice[h.Len()-1]
	h.IntSlice = h.IntSlice[:h.Len()-1]
	return last
}

func smallestOrder(n int, rules [][]int) []int {
	// <solve> _ = heap.Init
	// <solve> return nil
	waiting := make([][]int, n)
	left := make([]int, n)
	for _, rule := range rules {
		waiting[rule[0]] = append(waiting[rule[0]], rule[1])
		⟦left[rule[1]]++⟧
	}
	ready := &Numbers{} // 항상 가장 작은 번호가 나온다
	for i, need := range left {
		if need == 0 {
			heap.⟦Push⟧(ready, i)
		}
	}
	var order []int
	for ready.Len() > 0 {
		at := ⟦heap.Pop(ready)⟧.(int)
		order = append(order, at)
		for _, b := range waiting[at] {
			if left[b]--; ⟦left[b] == 0⟧ {
				heap.Push(ready, b)
			}
		}
	}
	if ⟦len(order) != n⟧ {
		return []int{-1}
	}
	return order
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var m int
	fmt.Fscan(in, &m)
	rules := make([][]int, m)
	for i := range rules {
		rules[i] = make([]int, 2)
		for j := range rules[i] {
			fmt.Fscan(in, &rules[i][j])
		}
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range smallestOrder(n, rules) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
