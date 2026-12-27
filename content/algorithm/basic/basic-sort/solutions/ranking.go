package main

import (
	"bufio"
	"cmp"
	"fmt"
	"os"
	"slices"
)

func ranking(rows [][]int) []int {
	// <solve> _ = slices.Sort[[]int]
	// <solve> _ = cmp.Compare[int]
	// <solve> return nil
	ids := make([]int, len(rows))
	for i := range ids {
		ids[i] = i + 1
	}
	slices.⟦SortFunc⟧(ids, func(a, b int) int {
		x, y := rows[a-1], rows[b-1]
		return cmp.⟦Or⟧(
			cmp.Compare(⟦y[0], x[0]⟧), // 많이 맞힌 쪽이 먼저
			cmp.Compare(⟦x[1], y[1]⟧),
			cmp.Compare(a, b),
		)
	})
	return ids
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	rows := make([][]int, n)
	for i := range rows {
		rows[i] = make([]int, 2)
		for j := range rows[i] {
			fmt.Fscan(in, &rows[i][j])
		}
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range ranking(rows) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
