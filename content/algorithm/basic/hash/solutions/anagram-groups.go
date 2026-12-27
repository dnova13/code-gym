package main

import (
	"bufio"
	"fmt"
	"os"
	"slices"
)

func countGroups(words []string) int {
	// <solve> _ = slices.Sort[[]int]
	// <solve> return -1
	keys := map[string]bool{}
	for _, w := range words {
		letters := []byte(w)
		⟦slices.Sort⟧(letters)
		keys[⟦string(letters)⟧] = true
	}
	return ⟦len(keys)⟧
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
	fmt.Println(countGroups(words))
}
