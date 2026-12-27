package main

import (
	"bufio"
	"fmt"
	"os"
)

func isValid(s string) bool {
	// <solve> return false
	close := map[rune]rune{'(': ')', '[': ']', '{': '}'}
	waiting := []rune{} // 기다리는 닫는 괄호
	for _, c := range s {
		if end, ok := close[c]; ok {
			waiting = ⟦append(waiting, end)⟧
			continue
		}
		last := len(waiting) - 1
		if last < 0 || waiting[last] ⟦!=⟧ c {
			return false
		}
		waiting = waiting[⟦:last⟧]
	}
	return len(waiting) == ⟦0⟧
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var s string
	fmt.Fscan(in, &s)
	if isValid(s) {
		fmt.Println("yes")
	} else {
		fmt.Println("no")
	}
}
