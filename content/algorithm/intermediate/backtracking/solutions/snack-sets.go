package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
)

func snackSets(target int, prices []int) []string {
	// <solve> _ = strings.Fields
	// <solve> return nil
	var out []string
	picked := []string{}
	var pick func(start, left int)
	pick = func(start, left int) {
		if left == 0 {
			out = append(out, strings.Join(picked, "+"))
			return
		}
		for i := start; i < len(prices); i++ {
			if ⟦prices[i] > left⟧ { // 뒤는 더 비싸다
				break
			}
			picked = append(picked, fmt.Sprint(prices[i]))
			pick(⟦i⟧, ⟦left-prices[i]⟧)
			picked = ⟦picked[:len(picked)-1]⟧
		}
	}
	pick(0, target)
	return out
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var target int
	fmt.Fscan(in, &target)
	prices := make([]int, n)
	for i := range prices {
		fmt.Fscan(in, &prices[i])
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range snackSets(target, prices) {
		fmt.Fprintln(out, x)
	}
}
