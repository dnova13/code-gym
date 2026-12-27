package main

import (
	"bufio"
	"fmt"
	"os"
	"slices"
)

func meetingTown(n int, roads [][]int) []int {
	// <solve> _ = slices.Sort[[]int]
	// <solve> return nil
	d := make([][]int, n)
	for i := range d {
		d[i] = make([]int, n)
		for j := range d[i] {
			if i != j {
				d[i][j] = 1_000_000 // 답보다 큰 수
			}
		}
	}
	for _, road := range roads {
		a, b := road[0], road[1]
		d[a][b] = ⟦min(d[a][b], road[2])⟧
		d[b][a] = d[a][b]
	}
	for ⟦k⟧ := range n { // 거쳐 가는 마을이 맨 바깥
		for i := range n {
			for j := range n {
				d[i][j] = min(d[i][j], ⟦d[i][k]+d[k][j]⟧)
			}
		}
	}
	best := []int{-1, 1_000_000}
	for i := range n {
		if worst := slices.⟦Max⟧(d[i]); ⟦worst < best[1]⟧ {
			best = []int{i, worst}
		}
	}
	return best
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
	for _, x := range meetingTown(n, roads) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
