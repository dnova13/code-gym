package main

import (
	"bufio"
	"fmt"
	"os"
)

func powerMod(a int, b int, m int) int {
	// <solve> return -1
	result, base := ⟦1%m⟧, a%m
	for ; b > 0; ⟦b /= 2⟧ {
		if ⟦b%2 == 1⟧ {
			result = result * base % m // 홀수면 하나를 꺼내 곱한다
		}
		base = ⟦base * base % m⟧ // 밑을 제곱하면 지수가 반이 된다
	}
	return result
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var a int
	fmt.Fscan(in, &a)
	var b int
	fmt.Fscan(in, &b)
	var m int
	fmt.Fscan(in, &m)
	fmt.Println(powerMod(a, b, m))
}
