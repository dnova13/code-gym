package main

import (
	"bufio"
	"fmt"
	"os"
)

func groupsAfter(n int, bridges [][]int) []int {
	// <solve> return nil
	parent := make([]int, n+1)
	for i := range parent {
		parent[i] = i
	}
	find := func(x int) int { // 무리의 대표. 지나간 길을 줄여 둔다
		for parent[x] != x {
			parent[x] = parent[parent[x]]
			x = parent[x]
		}
		return x
	}
	answer := make([]int, len(bridges))
	groups := ⟦n⟧ // 다리가 모두 끊긴 마지막 모습에서 시작한다
	for i := ⟦len(bridges) - 1⟧; i >= 0; i-- {
		answer[i] = ⟦groups⟧ // i번까지 끊긴 모습
		a, b := find(bridges[i][0]), find(bridges[i][1])
		if ⟦a != b⟧ { // 시간을 거꾸로 돌리면 끊는 것이 잇는 것이 된다
			parent[a] = ⟦b⟧
			groups--
		}
	}
	return answer
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var m int
	fmt.Fscan(in, &m)
	bridges := make([][]int, m)
	for i := range bridges {
		bridges[i] = make([]int, 2)
		for j := range bridges[i] {
			fmt.Fscan(in, &bridges[i][j])
		}
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range groupsAfter(n, bridges) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
