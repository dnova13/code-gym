package main

import (
	"bufio"
	"fmt"
	"os"
)

func rangeSums(a []int, queries [][]int) []int {
	// <solve> return nil
	sums := make([]int, ⟦len(a)+1⟧)
	for i, x := range a {
		sums[i+1] = ⟦sums[i] + x⟧
	}
	answers := make([]int, len(queries))
	for i, query := range queries {
		l, r := query[0], query[1]
		answers[i] = ⟦sums[r] - sums[l-1]⟧
	}
	return answers
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var q int
	fmt.Fscan(in, &q)
	a := make([]int, n)
	for i := range a {
		fmt.Fscan(in, &a[i])
	}
	queries := make([][]int, q)
	for i := range queries {
		queries[i] = make([]int, 2)
		for j := range queries[i] {
			fmt.Fscan(in, &queries[i][j])
		}
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range rangeSums(a, queries) {
		fmt.Fprintln(out, x)
	}
}
