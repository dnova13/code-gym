package main

import (
	"bufio"
	"fmt"
	"os"
)

func meetAgain(a int, b int) int {
	// <solve> return -1
	x, y := a, b
	for ⟦y != 0⟧ { // 나머지가 0이 될 때까지
		x, y = y, ⟦x%y⟧
	}
	return ⟦a / x⟧ * b // x가 최대공약수
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var a int
	fmt.Fscan(in, &a)
	var b int
	fmt.Fscan(in, &b)
	fmt.Println(meetAgain(a, b))
}
