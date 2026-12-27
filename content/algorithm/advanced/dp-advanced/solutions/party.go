package main

import (
	"bufio"
	"fmt"
	"os"
)

func bestParty(boss []int, joy []int) int {
	// <solve> return -1
	come, stay := make([]int, len(boss)), make([]int, len(boss)) // 내가 올 때와 안 올 때, 내 아래의 가장 큰 합
	for i := len(boss) - 1; i >= 0; i-- { // 부하가 늘 뒤에 있으니 부하부터 정해진다
		come[i] += ⟦joy[i]⟧
		if i > 0 {
			up := boss[i] - 1
			come[up] += ⟦stay[i]⟧ // 상사가 오면 나는 못 온다
			stay[up] += ⟦max(come[i], stay[i])⟧ // 상사가 안 오면 나는 마음대로
		}
	}
	return max(come[0], stay[0])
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
	joy := make([]int, n)
	for i := range joy {
		fmt.Fscan(in, &joy[i])
	}
	fmt.Println(bestParty(boss, joy))
}
