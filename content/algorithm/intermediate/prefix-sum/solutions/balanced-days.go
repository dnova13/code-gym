package main

import (
	"bufio"
	"fmt"
	"os"
)

func longestBalanced(days []int) int {
	// <solve> return -1
	first := map[int]int{⟦0: 0⟧} // 합이 처음 나온 자리
	sum, best := 0, 0
	for i, day := range days {
		sum += 2*day - 1 // 1은 1로, 0은 -1로
		if start, ok := first[sum]; ⟦ok⟧ {
			best = max(best, ⟦i+1-start⟧)
		} else {
			first[sum] = ⟦i + 1⟧
		}
	}
	return best
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	days := make([]int, n)
	for i := range days {
		fmt.Fscan(in, &days[i])
	}
	fmt.Println(longestBalanced(days))
}
