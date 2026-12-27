package main

import (
	"bufio"
	"fmt"
	"os"
)

func countDivisors(x int) int {
	// <solve> return -1
	count := 0
	for d := 1; ⟦d*d <= x⟧; d++ {
		if x%d != 0 {
			continue
		}
		if ⟦d*d == x⟧ {
			count++
		} else {
			count += ⟦2⟧
		}
	}
	return count
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var x int
	fmt.Fscan(in, &x)
	fmt.Println(countDivisors(x))
}
