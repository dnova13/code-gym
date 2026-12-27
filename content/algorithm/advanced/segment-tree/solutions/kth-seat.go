package main

import (
	"bufio"
	"fmt"
	"os"
)

func takeSeats(n int, ks []int) []int {
	// <solve> return nil
	size := 1
	for size < n {
		size *= 2
	}
	empty := make([]int, 2*size) // 칸마다 그 아래의 빈자리 수
	for i := range n {
		empty[size+i] = 1
	}
	for i := size - 1; i >= 1; i-- {
		empty[i] = ⟦empty[2*i] + empty[2*i+1]⟧
	}
	seats := make([]int, len(ks))
	for i, k := range ks {
		at := 1
		⟦empty[at]--⟧
		for ⟦at < size⟧ {
			at *= 2 // 왼쪽 아래로
			if ⟦empty[at] < k⟧ {
				k -= ⟦empty[at]⟧
				at++ // 오른쪽으로
			}
			empty[at]--
		}
		seats[i] = ⟦at - size + 1⟧
	}
	return seats
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var q int
	fmt.Fscan(in, &q)
	ks := make([]int, q)
	for i := range ks {
		fmt.Fscan(in, &ks[i])
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range takeSeats(n, ks) {
		fmt.Fprintln(out, x)
	}
}
