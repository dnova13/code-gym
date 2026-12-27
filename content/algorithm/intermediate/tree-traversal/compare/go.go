package main

import "fmt"

func inorder(tree [][]int) []int {
	var out []int
	var visit func(int)
	visit = func(node int) {
		if node == -1 {
			return
		}
		visit(tree[node][0])
		out = append(out, node) // 이 줄이 맨 위면 전위, 맨 아래면 후위
		visit(tree[node][1])
	}
	visit(0)
	return out
}

func main() {
	fmt.Println(inorder([][]int{{1, 2}, {3, 4}, {-1, -1}, {-1, -1}, {-1, -1}}))
}
