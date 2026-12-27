package main

import (
	"bufio"
	"fmt"
	"os"
)

func typingCost(words []string) int {
	// <solve> return -1
	type node struct {
		next   [26]*node
		passed int // 이 노드를 지나간 단어 수
	}
	root := &node{}
	for _, word := range words {
		at := root
		for _, c := range word {
			if ⟦at.next[c-'a'] == nil⟧ {
				at.next[c-'a'] = &node{}
			}
			at = at.next[c-'a']
			⟦at.passed++⟧
		}
	}
	total := 0
	for _, word := range words {
		at := root
		for _, c := range word {
			at = ⟦at.next[c-'a']⟧
			⟦total++⟧
			if ⟦at.passed == 1⟧ {
				break // 여기서부터는 나 혼자다
			}
		}
	}
	return total
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	words := make([]string, n)
	for i := range words {
		fmt.Fscan(in, &words[i])
	}
	fmt.Println(typingCost(words))
}
