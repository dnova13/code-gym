package main

import (
	"bufio"
	"fmt"
	"os"
)

func countPrimes(n int) int {
	// <solve> return -1
	crossed := make([]bool, n+1) // 소수가 아니라고 지운 수
	count := 0
	for p := 2; p <= n; p++ {
		if ⟦crossed[p]⟧ {
			continue
		}
		⟦count++⟧ // 여기까지 안 지워졌으면 소수다
		for x := ⟦p * p⟧; x <= n; x ⟦+= p⟧ {
			crossed[x] = true
		}
	}
	return count
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	fmt.Println(countPrimes(n))
}
