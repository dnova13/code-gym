package main

import (
	"bufio"
	"fmt"
	"os"
)

func unitLength(s string) int {
	// <solve> return -1
	n, k := len(s), 0
	fail := make([]int, n) // fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
	for i := 1; i < n; i++ {
		for k > 0 && ⟦s[i] != s[k]⟧ {
			k = ⟦fail[k-1]⟧
		}
		if s[i] == s[k] {
			k++
		}
		fail[i] = ⟦k⟧
	}
	if unit := ⟦n - k⟧; ⟦n%unit⟧ == 0 { // 이만큼 밀면 자기 자신과 겹친다. 딱 나누어떨어져야 되풀이다
		return unit
	}
	return n
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var s string
	fmt.Fscan(in, &s)
	fmt.Println(unitLength(s))
}
