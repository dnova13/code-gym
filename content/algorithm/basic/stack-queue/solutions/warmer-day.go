package main

import (
	"bufio"
	"fmt"
	"os"
)

func daysToWait(temps []int) []int {
	// <solve> return nil
	wait := make([]int, len(temps))
	open := []int{} // 아직 답을 못 찾은 날의 번호
	for i, t := range temps {
		for len(open) > 0 && ⟦temps[open[len(open)-1]] < t⟧ {
			day := open[len(open)-1]
			open = ⟦open[:len(open)-1]⟧
			wait[day] = ⟦i - day⟧
		}
		open = append(open, i)
	}
	return wait
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	temps := make([]int, n)
	for i := range temps {
		fmt.Fscan(in, &temps[i])
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range daysToWait(temps) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
