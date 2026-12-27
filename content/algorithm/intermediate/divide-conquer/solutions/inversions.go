package main

import (
	"bufio"
	"fmt"
	"os"
)

func countInversions(a []int) int {
	// <solve> return -1
	temp := make([]int, len(a))
	var sort func(from, to int) int
	sort = func(from, to int) int { // from 이상 to 미만을 정렬하고 뒤바뀐 짝을 센다
		if to-from <= 1 {
			return ⟦0⟧
		}
		mid := (from + to) / 2
		count := sort(from, mid) + ⟦sort(mid, to)⟧
		i, j := from, mid
		for k := from; k < to; k++ {
			if j == to || (i < mid && ⟦a[i] <= a[j]⟧) {
				temp[k] = a[i]
				i++
			} else {
				temp[k] = a[j]
				j++
				count += ⟦mid - i⟧ // 왼쪽에 남은 것이 모두 더 크다
			}
		}
		copy(a[from:to], temp[from:to])
		return count
	}
	return sort(0, len(a))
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
	fmt.Println(countInversions(a))
}
