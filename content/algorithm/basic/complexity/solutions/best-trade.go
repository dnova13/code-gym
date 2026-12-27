package main

import (
	"bufio"
	"fmt"
	"os"
)

func bestTrade(prices []int) int {
	// <solve> return -1
	cheapest, best := prices[0], ⟦0⟧
	for _, price := range prices {
		cheapest = ⟦min(cheapest, price)⟧
		best = max(best, ⟦price-cheapest⟧)
	}
	return best
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	prices := make([]int, n)
	for i := range prices {
		fmt.Fscan(in, &prices[i])
	}
	fmt.Println(bestTrade(prices))
}
