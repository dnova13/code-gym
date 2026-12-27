package main

import (
	"bufio"
	"fmt"
	"os"
)

func shortestSpan(target int, a []int) int {
	// <solve> return -1
	l, sum, best := 0, 0, len(a)+1
	for r, x := range a {
		sum += ⟦x⟧
		for ⟦sum >= target⟧ {
			best = min(best, ⟦r-l+1⟧)
			sum -= ⟦a[l]⟧
			l++
		}
	}
	if best > len(a) {
		return 0
	}
	return best
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var target int
	fmt.Fscan(in, &target)
	a := make([]int, n)
	for i := range a {
		fmt.Fscan(in, &a[i])
	}
	fmt.Println(shortestSpan(target, a))
}
