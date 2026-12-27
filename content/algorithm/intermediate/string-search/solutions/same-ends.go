package main

import (
	"bufio"
	"fmt"
	"os"
)

func sameEnds(s string) []int {
	// <solve> return nil
	fail, k := make([]int, len(s)), 0 // fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
	for i := 1; i < len(s); i++ {
		for k > 0 && s[i] != s[k] {
			k = ⟦fail[k-1]⟧
		}
		if s[i] == s[k] {
			k++
		}
		fail[i] = k
	}
	var sizes []int
	for size := ⟦len(s)⟧; ⟦size > 0⟧; size = ⟦fail[size-1]⟧ { // 가장 긴 것 안에서 다시 가장 긴 것
		sizes = append(sizes, size)
	}
	return sizes
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var s string
	fmt.Fscan(in, &s)
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range sameEnds(s) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
