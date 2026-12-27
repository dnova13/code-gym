package main

import "fmt"

type Node struct {
	value       int
	left, right *Node
}

// 넣은 뒤의 맨 위 노드를 돌려준다
func insert(node *Node, value int) *Node {
	if node == nil {
		return &Node{value: value}
	}
	if value < node.value {
		node.left = insert(node.left, value) // 작으면 왼쪽
	} else {
		node.right = insert(node.right, value) // 크면 오른쪽
	}
	return node
}

// 왼쪽 → 나 → 오른쪽 순서로 적으면 정렬된 순서가 된다
func walk(node *Node, out []int) []int {
	if node == nil {
		return out
	}
	out = append(walk(node.left, out), node.value)
	return walk(node.right, out)
}

func sortedOrder(a []int) []int {
	var root *Node
	for _, x := range a {
		root = insert(root, x)
	}
	return walk(root, nil)
}

func main() {
	a := []int{5, 3, 8, 1, 4}
	fmt.Println(sortedOrder(a))
}
