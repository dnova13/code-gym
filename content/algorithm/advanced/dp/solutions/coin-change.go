package main

import (
	"bufio"
	"fmt"
	"os"
)

func minCoins(amount int, unit []int) int {
	// <solve> return -1
	best := make([]int, amount+1) // best[0]은 0
	for x := 1; x <= amount; x++ {
		best[x] = ⟦amount + 1⟧ // 답이 될 수 없는 큰 수
		for _, c := range unit {
			if ⟦c <= x⟧ {
				best[x] = min(best[x], ⟦best[x-c]+1⟧)
			}
		}
	}
	if best[amount] > amount {
		return ⟦-1⟧
	}
	return best[amount]
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var units int
	fmt.Fscan(in, &units)
	var amount int
	fmt.Fscan(in, &amount)
	unit := make([]int, units)
	for i := range unit {
		fmt.Fscan(in, &unit[i])
	}
	fmt.Println(minCoins(amount, unit))
}
