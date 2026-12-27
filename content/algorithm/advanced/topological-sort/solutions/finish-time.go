package main

import (
	"bufio"
	"fmt"
	"os"
)

func finishTime(time []int, rules [][]int) int {
	// <solve> return -1
	n, answer := len(time), 0
	after := make([][]int, n+1)
	left, start := make([]int, n+1), make([]int, n+1) // 안 끝난 앞일의 수, 시작할 수 있는 가장 이른 때
	for _, r := range rules {
		after[r[0]] = append(after[r[0]], r[1])
		left[r[1]]++
	}
	ready := []int{}
	for i := 1; i <= n; i++ {
		if ⟦left[i] == 0⟧ {
			ready = append(ready, i)
		}
	}
	for len(ready) > 0 {
		now := ready[0]
		ready = ready[1:]
		end := ⟦start[now] + time[now-1]⟧
		answer = max(answer, end)
		for _, next := range after[now] {
			start[next] = ⟦max(start[next], end)⟧ // 가장 늦게 끝나는 앞일을 기다린다
			left[next]--
			if ⟦left[next] == 0⟧ {
				ready = append(ready, next)
			}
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
	time := make([]int, n)
	for i := range time {
		fmt.Fscan(in, &time[i])
	}
	rules := make([][]int, m)
	for i := range rules {
		rules[i] = make([]int, 2)
		for j := range rules[i] {
			fmt.Fscan(in, &rules[i][j])
		}
	}
	fmt.Println(finishTime(time, rules))
}
