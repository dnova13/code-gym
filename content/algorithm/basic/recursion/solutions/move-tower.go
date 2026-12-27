package main

import (
	"bufio"
	"fmt"
	"os"
)

func moveTower(n int) []string {
	// <solve> return nil
	var moves []string
	var move func(count, from, to int)
	move = func(count, from, to int) {
		if count == ⟦0⟧ {
			return
		}
		rest := ⟦6 - from - to⟧ // 남는 막대
		move(count-1, from, ⟦rest⟧)
		moves = append(moves, fmt.Sprint(from, ">", to))
		move(count-1, ⟦rest⟧, to)
	}
	move(n, 1, 3)
	return moves
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range moveTower(n) {
		fmt.Fprintln(out, x)
	}
}
