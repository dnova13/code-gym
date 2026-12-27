package main

import (
	"bufio"
	"fmt"
	"os"
)

func loopLength(next []int) int {
	// <solve> return -1
	slow, fast := 0, 0
	for {
		if fast == -1 || ⟦next[fast] == -1⟧ { // 밖으로 나갔다
			return 0
		}
		slow = next[slow]
		fast = ⟦next[next[fast]]⟧
		if ⟦slow == fast⟧ {
			break
		}
	}

	count := 1
	for at := next[slow]; at != ⟦slow⟧; at = next[at] {
		count++
	}
	return count
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	next := make([]int, n)
	for i := range next {
		fmt.Fscan(in, &next[i])
	}
	fmt.Println(loopLength(next))
}
