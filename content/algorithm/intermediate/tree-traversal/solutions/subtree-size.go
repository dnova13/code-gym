package main

import (
	"bufio"
	"fmt"
	"os"
)

func teamSizes(boss []int) []int {
	// <solve> return nil
	size := make([]int, len(boss))
	for i := ⟦len(boss) - 1⟧; i ⟦>= 1⟧; i-- { // 부하가 늘 뒤에 있으니 뒤에서부터 보면 부하가 먼저 끝난다
		size[⟦boss[i]-1⟧] += ⟦size[i] + 1⟧ // 내 부하들과 나
	}
	return size
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	boss := make([]int, n)
	for i := range boss {
		fmt.Fscan(in, &boss[i])
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range teamSizes(boss) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
