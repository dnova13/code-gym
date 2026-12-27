package main

import (
	"bufio"
	"fmt"
	"os"
	"slices"
)

func maxMeetings(rows [][]int) int {
	// <solve> _ = slices.Sort[[]int]
	// <solve> return -1
	slices.SortFunc(rows, func(a, b []int) int { return ⟦a[1] - b[1]⟧ })
	count, free := 0, 0 // free: 회의실이 비는 시각
	for _, row := range rows {
		if ⟦row[0] >= free⟧ {
			count++
			free = ⟦row[1]⟧
		}
	}
	return count
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	rows := make([][]int, n)
	for i := range rows {
		rows[i] = make([]int, 2)
		for j := range rows[i] {
			fmt.Fscan(in, &rows[i][j])
		}
	}
	fmt.Println(maxMeetings(rows))
}
