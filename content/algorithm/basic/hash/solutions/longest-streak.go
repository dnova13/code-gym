package main

import (
	"bufio"
	"fmt"
	"os"
)

func longestStreak(days []int) int {
	// <solve> return -1
	set := make(map[int]bool, len(days))
	for _, day := range days {
		set[day] = true
	}
	best := 0
	for day := range set {
		if set[⟦day-1⟧] { // 시작하는 날에서만 센다
			⟦continue⟧
		}
		end := day
		for set[⟦end+1⟧] {
			end++
		}
		best = max(best, end-day+1)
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
	fmt.Println(longestStreak(days))
}
