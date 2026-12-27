package main

import (
	"bufio"
	"fmt"
	"os"
)

func liveSales(a []int, events [][]int) []int {
	// <solve> return nil
	size := 1
	for size < len(a) {
		size *= 2
	}
	tree := make([]int, 2*size)
	copy(tree[⟦size⟧:], a)
	for i := size - 1; i >= 1; i-- {
		tree[i] = ⟦tree[2*i] + tree[2*i+1]⟧
	}
	var out []int
	for _, event := range events {
		x, y := event[1], event[2]
		if event[0] == 1 {
			i := size + x
			tree[i] = y
			for i > 1 { // 위로 올라가며 고친다
				i = ⟦i / 2⟧
				tree[i] = tree[2*i] + tree[2*i+1]
			}
			continue
		}
		sum := 0
		for l, r := size+x, ⟦size+y+1⟧; l < r; l, r = l/2, r/2 {
			if ⟦l%2 == 1⟧ {
				sum += tree[l]
				l++
			}
			if r%2 == 1 {
				⟦r--⟧
				sum += tree[r]
			}
		}
		out = append(out, sum)
	}
	return out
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
	events := make([][]int, q)
	for i := range events {
		events[i] = make([]int, 3)
		for j := range events[i] {
			fmt.Fscan(in, &events[i][j])
		}
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range liveSales(a, events) {
		fmt.Fprintln(out, x)
	}
}
