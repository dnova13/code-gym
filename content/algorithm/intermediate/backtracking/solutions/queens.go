package main

import (
	"bufio"
	"fmt"
	"os"
)

func countQueens(n int) int {
	// <solve> return -1
	column := make([]bool, n)
	sum := make([]bool, 2*n)  // 줄 + 칸이 같은 대각선
	diff := make([]bool, 2*n) // 줄 - 칸이 같은 대각선
	var place func(int) int
	place = func(row int) int {
		if row == n {
			return ⟦1⟧
		}
		count := 0
		for x := range n {
			if column[x] || ⟦sum[row+x]⟧ || diff[row-x+n] {
				continue
			}
			column[x], sum[row+x], diff[row-x+n] = true, true, true
			count += ⟦place(row + 1)⟧
			column[x], sum[row+x], diff[row-x+n] = ⟦false, false, false⟧
		}
		return count
	}
	return place(0)
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	fmt.Println(countQueens(n))
}
