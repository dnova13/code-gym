package main

import (
	"bufio"
	"fmt"
	"os"
)

func countPeaks(a []int) int {
	// <solve> return -1
	count := 0
	for i := ⟦1⟧; i < ⟦len(a)-1⟧; i++ { // 양쪽 끝은 이웃이 하나라 뺀다
		if ⟦a[i-1] < a[i] && a[i] > a[i+1]⟧ {
			count++
		}
	}
	return count
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	a := make([]int, n)
	for i := range a {
		fmt.Fscan(in, &a[i])
	}
	fmt.Println(countPeaks(a))
}
