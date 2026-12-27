package main

import (
	"bufio"
	"fmt"
	"os"
)

func find(nums []int, target int) int {
	// <solve> return -1
	lo, hi := 0, len(nums)-1
	for ⟦lo <= hi⟧ {
		mid := lo + (hi-lo)/2
		if nums[mid] == target {
			return mid
		}
		if nums[mid] < target {
			lo = ⟦mid + 1⟧
		} else {
			hi = ⟦mid - 1⟧
		}
	}
	return -1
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
		var target int
		fmt.Fscan(in, &target)
		fmt.Fprintln(out, find(nums, target))
	}
}
