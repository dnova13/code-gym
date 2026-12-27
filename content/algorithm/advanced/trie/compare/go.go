package main

import "fmt"

type Node struct {
	next map[rune]*Node
	end  bool // 단어가 여기서 끝나나
}

func newNode() *Node { return &Node{next: map[rune]*Node{}} }

func hasWords(words []string, asked []string) []int {
	root := newNode()
	for _, word := range words { // 넣기: 없으면 만들며 내려간다
		node := root
		for _, c := range word {
			if node.next[c] == nil {
				node.next[c] = newNode()
			}
			node = node.next[c]
		}
		node.end = true
	}
	found := make([]int, len(asked))
	for i, word := range asked { // 찾기: 만들지 않고 내려간다
		node := root
		for _, c := range word {
			if node != nil {
				node = node.next[c]
			}
		}
		if node != nil && node.end {
			found[i] = 1
		}
	}
	return found
}

func main() {
	fmt.Println(hasWords([]string{"to", "tea", "ten"}, []string{"tea", "te", "tent"}))
}
