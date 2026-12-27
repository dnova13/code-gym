package main

import (
	"bufio"
	"fmt"
	"os"
)

func countSwaps(a []int) int {
	// <solve> return -1
	swaps := 0
	for end := len(a) - 1; end > 0; end-- {
		for i := 0; i < ⟦end⟧; i++ {
			if ⟦a[i] > a[i+1]⟧ {
				a[i], a[i+1] = ⟦a[i+1], a[i]⟧
				swaps++
			}
		}
	}
	return swaps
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
	fmt.Println(countSwaps(a))
}
