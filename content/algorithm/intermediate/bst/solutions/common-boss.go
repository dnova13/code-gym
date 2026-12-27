package main

import (
	"bufio"
	"fmt"
	"os"
)

func commonBoss(x int, y int, nodes [][]int) int {
	// <solve> return -1
	now := ⟦1⟧
	for {
		value, left, right := nodes[now-1][0], nodes[now-1][1], nodes[now-1][2]
		switch {
		case ⟦x < value && y < value⟧:
			now = ⟦left⟧ // 둘 다 왼쪽에 있다
		case ⟦x > value && y > value⟧:
			now = right // 둘 다 오른쪽에 있다
		default:
			return ⟦value⟧ // 여기서 갈라진다
		}
	}
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var x int
	fmt.Fscan(in, &x)
	var y int
	fmt.Fscan(in, &y)
	nodes := make([][]int, n)
	for i := range nodes {
		nodes[i] = make([]int, 3)
		for j := range nodes[i] {
			fmt.Fscan(in, &nodes[i][j])
		}
	}
	fmt.Println(commonBoss(x, y, nodes))
}
