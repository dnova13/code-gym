package main

import (
	"bufio"
	"fmt"
	"os"
)

func countPapers(n int, g [][]int) []int {
	// <solve> return nil
	count := make([]int, 2)
	var cut func(y, x, size int)
	cut = func(y, x, size int) {
		same := true
		for r := y; r < y+size && same; r++ {
			for c := x; c < x+size; c++ {
				same = same && ⟦g[r][c] == g[y][x]⟧
			}
		}
		if same {
			⟦count[g[y][x]]++⟧
			return
		}
		half := ⟦size / 2⟧
		for i := range 4 {
			cut(⟦y+i/2*half⟧, x+i%2*half, half)
		}
	}
	cut(0, 0, n)
	return count
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	g := make([][]int, n)
	for i := range g {
		g[i] = make([]int, n)
		for j := range g[i] {
			fmt.Fscan(in, &g[i][j])
		}
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range countPapers(n, g) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
