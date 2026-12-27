package main

import (
	"bufio"
	"fmt"
	"os"
)

func minSemesters(n int, rules [][]int) int {
	// <solve> return -1
	waiting := make([][]int, n)
	left := make([]int, n) // 앞에 남은 과목 수
	for _, rule := range rules {
		a, b := rule[0], rule[1]
		waiting[a] = append(waiting[a], ⟦b⟧)
		left[⟦b⟧]++
	}
	var now []int // 이번 학기에 듣는 과목
	for i, need := range left {
		if ⟦need == 0⟧ {
			now = append(now, i)
		}
	}
	count, done := 0, 0
	for len(now) > 0 {
		count++
		done += ⟦len(now)⟧
		var next []int
		for _, at := range now {
			for _, b := range waiting[at] {
				if left[b]--; ⟦left[b] == 0⟧ {
					next = append(next, b)
				}
			}
		}
		now = ⟦next⟧
	}
	if done != n {
		return -1
	}
	return count
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var m int
	fmt.Fscan(in, &m)
	rules := make([][]int, m)
	for i := range rules {
		rules[i] = make([]int, 2)
		for j := range rules[i] {
			fmt.Fscan(in, &rules[i][j])
		}
	}
	fmt.Println(minSemesters(n, rules))
}
