package main

import (
	"bufio"
	"fmt"
	"os"
)

func lonelyPair(a []int) []int {
	// <solve> return nil
	mixed := 0
	for _, x := range a {
		mixed ⟦^=⟧ x // 두 번호의 XOR만 남는다
	}
	bit := ⟦mixed & -mixed⟧ // 두 번호가 다른 비트 하나
	first := 0
	for _, x := range a {
		if ⟦x&bit != 0⟧ {
			first ^= x
		}
	}
	second := ⟦mixed ^ first⟧
	return []int{min(first, second), max(first, second)}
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
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range lonelyPair(a) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
