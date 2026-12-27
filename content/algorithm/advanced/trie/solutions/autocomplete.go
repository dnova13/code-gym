package main

import (
	"bufio"
	"fmt"
	"os"
)

// <solve> func countPrefixes(words []string, asked []string) []int {
// <solve> 	return nil
// <solve> }
type Node struct {
	next  [26]*Node
	count int // 여기를 지나간 단어의 수
}

func countPrefixes(words []string, asked []string) []int {
	root := &Node{}
	for _, word := range words {
		node := root
		for _, c := range word {
			child := &node.next[c-'a']
			if *child == nil {
				*child = ⟦&Node{}⟧
			}
			node = ⟦*child⟧
			⟦node.count++⟧
		}
	}
	out := make([]int, len(asked))
	for i, prefix := range asked {
		node := root
		for _, c := range prefix {
			if ⟦node != nil⟧ {
				node = node.next[c-'a']
			}
		}
		if node != nil {
			out[i] = ⟦node.count⟧
		}
	}
	return out
}
// <end>

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var q int
	fmt.Fscan(in, &q)
	words := make([]string, n)
	for i := range words {
		fmt.Fscan(in, &words[i])
	}
	asked := make([]string, q)
	for i := range asked {
		fmt.Fscan(in, &asked[i])
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range countPrefixes(words, asked) {
		fmt.Fprintln(out, x)
	}
}
