package main

import (
	"bufio"
	"fmt"
	"os"
)

type Node struct {
	Value int
	Next  *Node
}

func reversed(a []int) []int {
	// <solve> return nil
	var head *Node
	for i := len(a) - 1; i >= 0; i-- {
		head = &Node{a[i], head}
	}

	var prev *Node
	for node := head; node != nil; {
		next := ⟦node.Next⟧
		node.Next = ⟦prev⟧
		prev = ⟦node⟧
		node = next
	}

	var out []int
	for node := ⟦prev⟧; node != nil; node = node.Next {
		out = append(out, node.Value)
	}
	return out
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
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range reversed(a) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
