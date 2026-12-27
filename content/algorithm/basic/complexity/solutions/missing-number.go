package main

import (
	"bufio"
	"fmt"
	"os"
)

func missingNumber(a []int) int {
	// <solve> return -1
	last := len(a) + 1
	sum := ⟦last * (last + 1) / 2⟧ // 1부터 last까지의 합
	for _, x := range a {
		sum ⟦-=⟧ x
	}
	return sum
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
	fmt.Println(missingNumber(a))
}
