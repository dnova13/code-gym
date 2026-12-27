package main

import (
	"bufio"
	"fmt"
	"math"
	"os"
)

func answerAll(a []int, queries [][]int) []int {
	// <solve> _ = math.MaxInt
	// <solve> return nil
	n := len(a)
	tree := append(make([]int, n), a...) // n번부터가 원래 값, i번은 2i와 2i+1 중 작은 값
	for i := n - 1; i > 0; i-- {
		tree[i] = min(tree[2*i], tree[2*i+1])
	}
	var answers []int
	for _, query := range queries {
		kind, x, y := query[0], query[1], query[2]
		if kind == 1 {
			i := ⟦n + x - 1⟧
			tree[i] = y
			for i /= 2; ⟦i > 0⟧; i /= 2 { // 위로 올라가며 다시 고른다
				tree[i] = ⟦min(tree[2*i], tree[2*i+1])⟧
			}
			continue
		}
		best := ⟦math.MaxInt⟧
		for l, r := n+x-1, n+y; l < r; l, r = l/2, r/2 { // l은 넣고 r은 뺀 구간
			if ⟦l%2 == 1⟧ {
				best = min(best, tree[l])
				l++
			}
			if r%2 == 1 {
				r--
				best = min(best, tree[r])
			}
		}
		answers = append(answers, best)
	}
	return answers
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var q int
	fmt.Fscan(in, &q)
	a := make([]int, n)
	for i := range a {
		fmt.Fscan(in, &a[i])
	}
	queries := make([][]int, q)
	for i := range queries {
		queries[i] = make([]int, 3)
		for j := range queries[i] {
			fmt.Fscan(in, &queries[i][j])
		}
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range answerAll(a, queries) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
