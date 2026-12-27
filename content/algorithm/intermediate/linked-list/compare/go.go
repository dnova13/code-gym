package main

import "fmt"

type Node struct {
	Value int
	Next  *Node
}

func middle(a []int) int {
	var head *Node
	for i := len(a) - 1; i >= 0; i-- { // 뒤에서부터 잇는다
		head = &Node{a[i], head}
	}
	slow, fast := head, head
	for fast != nil && fast.Next != nil { // 토끼는 두 칸, 거북이는 한 칸
		slow, fast = slow.Next, fast.Next.Next
	}
	return slow.Value
}

func main() {
	fmt.Println(middle([]int{1, 2, 3, 4, 5}))
}
