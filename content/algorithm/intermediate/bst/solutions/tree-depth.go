package main

import (
	"bufio"
	"fmt"
	"os"
)

func treeDepth(a []int) int {
	// <solve> return -1
	type node struct {
		value       int
		left, right *node
	}
	var root *node
	deepest := 0
	for _, x := range a {
		at, depth := &root, 1 // at: 다음 노드를 가리키는 자리의 주소
		for ⟦*at != nil⟧ {
			if ⟦x < (*at).value⟧ {
				at = ⟦&(*at).left⟧
			} else {
				at = &(*at).right
			}
			depth++
		}
		*at = ⟦&node{value: x}⟧ // 빈자리를 만났다
		deepest = max(deepest, depth)
	}
	return deepest
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	a := make([]int, n)
	for i := range a {
		fmt.Fscan(in, &a[i])
	}
	fmt.Println(treeDepth(a))
}
