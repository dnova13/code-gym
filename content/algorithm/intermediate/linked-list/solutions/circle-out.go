package main

import (
	"bufio"
	"fmt"
	"os"
)

func circleOut(n int, k int) []int {
	// <solve> return nil
	next := make([]int, n) // next[i]: i번 사람의 바로 다음 사람
	for i := range next {
		next[i] = ⟦(i + 1) % n⟧ // 마지막은 처음으로 이어진다
	}
	prev, order := n-1, make([]int, 0, n)
	for range n {
		for step := 1; step < k; step++ {
			prev = ⟦next[prev]⟧
		}
		gone := next[prev]
		next[prev] = ⟦next[gone]⟧ // 건너뛰게 이으면 빠진다
		order = append(order, gone+1)
	}
	return order
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var k int
	fmt.Fscan(in, &k)
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range circleOut(n, k) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
