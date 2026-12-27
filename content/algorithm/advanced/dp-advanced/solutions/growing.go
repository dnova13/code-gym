package main

import (
	"bufio"
	"fmt"
	"os"
	"slices"
)

func longestGrowth(a []int) int {
	// <solve> _ = slices.Sort[[]int]
	// <solve> return -1
	var tail []int // tail[k]: 길이 k+1로 고른 것들의 끝값 중 가장 작은 값
	for _, x := range a {
		at, _ := slices.⟦BinarySearch⟧(tail, ⟦x⟧) // x 이상인 첫 자리
		if at == ⟦len(tail)⟧ {
			tail = append(tail, x) // 하나 더 길어졌다
		} else {
			⟦tail[at] = x⟧ // 끝값을 더 작게 바꾼다
		}
	}
	return len(tail)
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
	fmt.Println(longestGrowth(a))
}
