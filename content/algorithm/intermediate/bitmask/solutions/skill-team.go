package main

import (
	"bufio"
	"fmt"
	"math/bits"
	"os"
)

func smallestTeam(s int, people []int) int {
	// <solve> _ = bits.OnesCount
	// <solve> return -1
	all, best := ⟦1<<s-1⟧, -1
	for team := range ⟦1 << len(people)⟧ {
		skills := 0
		for i, p := range people {
			if ⟦team>>i&1⟧ == 1 {
				skills ⟦|=⟧ p
			}
		}
		size := bits.OnesCount(uint(team))
		if skills == all && (best == -1 || size < best) {
			best = size
		}
	}
	return best
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var s int
	fmt.Fscan(in, &s)
	people := make([]int, n)
	for i := range people {
		fmt.Fscan(in, &people[i])
	}
	fmt.Println(smallestTeam(s, people))
}
