package main

import (
	"bufio"
	"fmt"
	"os"
)

func addRanges(n int, gifts [][]int) []int {
	// <solve> return nil
	diff := make([]int, n+1) // diff[i]: 바로 앞 칸보다 얼마나 늘었나
	for _, gift := range gifts {
		left, right, value := gift[0], gift[1], gift[2]
		diff[left-1] ⟦+=⟧ value
		diff[⟦right⟧] ⟦-=⟧ value // 구간이 끝난 다음 칸에서 되돌린다
	}
	for i := 1; i < n; i++ {
		diff[i] += ⟦diff[i-1]⟧
	}
	return diff[:n]
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var q int
	fmt.Fscan(in, &q)
	gifts := make([][]int, q)
	for i := range gifts {
		gifts[i] = make([]int, 3)
		for j := range gifts[i] {
			fmt.Fscan(in, &gifts[i][j])
		}
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range addRanges(n, gifts) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
