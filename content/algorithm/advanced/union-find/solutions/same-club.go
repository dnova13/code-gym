package main

import (
	"bufio"
	"fmt"
	"os"
)

func sameClub(n int, events [][]int) []int {
	// <solve> return nil
	parent := make([]int, n)
	for i := range parent {
		parent[i] = ⟦i⟧
	}
	find := func(x int) int { // 모임의 대표
		for ⟦parent[x] != x⟧ {
			parent[x] = ⟦parent[parent[x]]⟧
			x = parent[x]
		}
		return x
	}
	var out []int
	for _, event := range events {
		a, b := find(event[1]), find(event[2])
		switch {
		case event[0] == 0:
			⟦parent[a] = b⟧
		case ⟦a == b⟧:
			out = append(out, 1)
		default:
			out = append(out, 0)
		}
	}
	return out
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var q int
	fmt.Fscan(in, &q)
	events := make([][]int, q)
	for i := range events {
		events[i] = make([]int, 3)
		for j := range events[i] {
			fmt.Fscan(in, &events[i][j])
		}
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range sameClub(n, events) {
		fmt.Fprintln(out, x)
	}
}
