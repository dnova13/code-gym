package main

import (
	"bufio"
	"fmt"
	"os"
)

func commonLength(a string, b string) int {
	// <solve> return -1
	length := make([][]int, len(a)+1)
	for i := range length {
		length[i] = make([]int, ⟦len(b)+1⟧)
	}
	for i := 1; i <= len(a); i++ {
		for j := 1; j <= len(b); j++ {
			if ⟦a[i-1] == b[j-1]⟧ {
				length[i][j] = ⟦length[i-1][j-1] + 1⟧
			} else {
				length[i][j] = max(⟦length[i-1][j]⟧, length[i][j-1])
			}
		}
	}
	return length[len(a)][len(b)]
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var a string
	fmt.Fscan(in, &a)
	var b string
	fmt.Fscan(in, &b)
	fmt.Println(commonLength(a, b))
}
