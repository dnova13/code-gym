package main

import (
	"bufio"
	"fmt"
	"os"
)

func recentVisits(span int, times []int) []int {
	// <solve> return nil
	counts := make([]int, len(times))
	recent := []int{}
	for i, t := range times {
		recent = append(recent, t)
		for recent[⟦0⟧] < ⟦t-span⟧ {
			recent = ⟦recent[1:]⟧
		}
		counts[i] = ⟦len(recent)⟧
	}
	return counts
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var span int
	fmt.Fscan(in, &span)
	times := make([]int, n)
	for i := range times {
		fmt.Fscan(in, &times[i])
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range recentVisits(span, times) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
