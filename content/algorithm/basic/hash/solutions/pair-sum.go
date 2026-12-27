package main

import (
	"bufio"
	"fmt"
	"os"
)

func countPairs(target int, a []int) int {
	// <solve> return -1
	seen := ⟦map[int]int{}⟧
	count := 0
	for _, x := range a {
		count += seen[⟦target-x⟧]
		seen[x]⟦++⟧
	}
	return count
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
	fmt.Println(countPairs(target, a))
}
