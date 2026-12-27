package main

import (
	"bufio"
	"fmt"
	"os"
	"slices"
)

func happyKids(want []int, size []int) int {
	// <solve> _ = slices.Sort[[]int]
	// <solve> return -1
	slices.Sort(want)
	slices.Sort(⟦size⟧)
	kid := 0
	for _, cookie := range size { // 작은 과자부터
		if ⟦kid < len(want)⟧ && ⟦cookie >= want[kid]⟧ {
			⟦kid++⟧ // 가장 적게 바라는 아이에게 준다
		}
	}
	return kid
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var m int
	fmt.Fscan(in, &m)
	want := make([]int, n)
	for i := range want {
		fmt.Fscan(in, &want[i])
	}
	size := make([]int, m)
	for i := range size {
		fmt.Fscan(in, &size[i])
	}
	fmt.Println(happyKids(want, size))
}
