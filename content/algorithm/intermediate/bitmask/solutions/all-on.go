package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
)

func fewestSwitches(n int, switches []string) int {
	// <solve> _ = strconv.ParseInt
	// <solve> return -1
	light := make([]int, len(switches))
	for i, s := range switches {
		bits, _ := strconv.ParseInt(s, ⟦2⟧, 64) // 2진수로 읽는다
		light[i] = int(bits)
	}
	all, best := ⟦1<<n-1⟧, -1 // all: n개가 모두 켜진 모습
	for pick := range ⟦1 << len(light)⟧ { // 누를 스위치를 고르는 모든 방법
		on, count := 0, 0
		for i, bits := range light {
			if ⟦pick>>i&1 == 1⟧ {
				on ⟦^=⟧ bits // 켜진 것은 꺼지고 꺼진 것은 켜진다
				count++
			}
		}
		if on == all && (best < 0 || count < best) {
			best = count
		}
	}
	return best
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var m int
	fmt.Fscan(in, &m)
	switches := make([]string, m)
	for i := range switches {
		fmt.Fscan(in, &switches[i])
	}
	fmt.Println(fewestSwitches(n, switches))
}
