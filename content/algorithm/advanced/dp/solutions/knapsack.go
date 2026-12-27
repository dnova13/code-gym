package main

import (
	"bufio"
	"fmt"
	"os"
)

func pack(limit int, items [][]int) int {
	// <solve> return -1
	best := make([]int, limit+1) // best[w]: 무게 w까지 담을 때의 가장 큰 가치
	for _, item := range items {
		weight, value := item[0], item[1]
		for w := ⟦limit⟧; w >= weight; ⟦w--⟧ { // 큰 쪽부터 채워야 한 번만 담는다
			best[w] = max(⟦best[w]⟧, ⟦best[w-weight]+value⟧)
		}
	}
	return best[⟦limit⟧]
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var limit int
	fmt.Fscan(in, &limit)
	items := make([][]int, n)
	for i := range items {
		items[i] = make([]int, 2)
		for j := range items[i] {
			fmt.Fscan(in, &items[i][j])
		}
	}
	fmt.Println(pack(limit, items))
}
