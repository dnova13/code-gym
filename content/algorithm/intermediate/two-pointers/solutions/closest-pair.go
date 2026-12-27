package main

import (
	"bufio"
	"fmt"
	"os"
	"slices"
)

func closestPair(a []int) int {
	// <solve> _ = slices.Sort[[]int]
	// <solve> return -1
	⟦slices.Sort⟧(a)
	l, r := 0, ⟦len(a)-1⟧
	best := 2_000_000_000
	for l < r {
		sum := a[l] + a[r]
		best = min(best, max(sum, -sum))
		if ⟦sum > 0⟧ {
			r--
		} else {
			l++
		}
	}
	return best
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
	fmt.Println(closestPair(a))
}
