package main

import (
	"bufio"
	"fmt"
	"os"
)

// target 이상이 처음 나오는 위치
func lowerBound(nums []int, target int) int {
	// <solve> return 0
	lo, hi := 0, len(nums)
	for lo < hi {
		mid := lo + (hi-lo)/2
		if ⟦nums[mid] < target⟧ {
			lo = mid + 1
		} else {
			hi = ⟦mid⟧
		}
	}
	return lo
	// <end>
}

func main() {
	in := bufio.NewReaderSize(os.Stdin, 1<<20)
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()

	var n, q int
	fmt.Fscan(in, &n, &q)
	nums := make([]int, n)
	for i := range nums {
		fmt.Fscan(in, &nums[i])
	}
	for ; q > 0; q-- {
		var x int
		fmt.Fscan(in, &x)
		fmt.Fprintln(out, lowerBound(nums, ⟦x + 1⟧)-lowerBound(nums, x))
	}
}
