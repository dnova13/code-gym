package main

import (
	"bufio"
	"fmt"
	"os"
)

func uniqueRun(s string) int {
	// <solve> return -1
	last := map[rune]int{} // 글자가 마지막으로 나온 자리 + 1
	l, best := 0, 0
	for r, c := range s {
		l = ⟦max⟧(l, last[c])
		last[c] = ⟦r + 1⟧
		best = max(best, ⟦r-l+1⟧)
	}
	return best
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var s string
	fmt.Fscan(in, &s)
	fmt.Println(uniqueRun(s))
}
