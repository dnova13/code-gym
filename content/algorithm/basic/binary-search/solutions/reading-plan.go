package main

import (
	"bufio"
	"fmt"
	"os"
	"slices"
)

// 하루 최대 limit쪽일 때 걸리는 날짜
func daysNeeded(pages []int, limit int) int {
	days, today := 1, 0
	for _, p := range pages {
		if today+p > limit {
			days++
			today = 0
		}
		today += p
	}
	return days
}

func smallestLimit(pages []int, d int) int {
	total := 0
	for _, p := range pages {
		total += p
	}
	longest := slices.Max(pages)
	// <solve> return longest + total
	lo, hi := ⟦longest⟧, total
	for lo < hi {
		mid := lo + (hi-lo)/2
		if ⟦daysNeeded(pages, mid) <= d⟧ {
			hi = mid
		} else {
			lo = ⟦mid + 1⟧
		}
	}
	return lo
	// <end>
}

func main() {
	in := bufio.NewReaderSize(os.Stdin, 1<<20)
	var n, d int
	fmt.Fscan(in, &n, &d)
	pages := make([]int, n)
	for i := range pages {
		fmt.Fscan(in, &pages[i])
	}
	fmt.Println(smallestLimit(pages, d))
}
