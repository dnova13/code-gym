package main

import (
	"bufio"
	"fmt"
	"os"
)

func sortScores(a []int) []int {
	// <solve> return nil
	var count [⟦101⟧]int // count[점수]: 그 점수가 몇 번 나왔나
	for _, x := range a {
		⟦count[x]++⟧
	}
	sorted := make([]int, 0, len(a))
	for score, times := range count {
		for range ⟦times⟧ {
			sorted = append(sorted, ⟦score⟧)
		}
	}
	return sorted
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	a := make([]int, n)
	for i := range a {
		fmt.Fscan(in, &a[i])
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range sortScores(a) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
