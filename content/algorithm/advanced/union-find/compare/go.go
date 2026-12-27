package main

import "fmt"

type Groups []int // 저마다의 위. 자기 자신이면 대표

func (parent Groups) Find(x int) int { // 묶음의 대표
	for parent[x] != x {
		parent[x] = parent[parent[x]] // 한 칸 건너뛰어 붙인다
		x = parent[x]
	}
	return x
}

func groupCount(n int, pairs [][]int) int {
	parent := make(Groups, n)
	for i := range parent {
		parent[i] = i // 처음에는 모두 자기가 대표
	}
	groups := n
	for _, pair := range pairs {
		a, b := parent.Find(pair[0]), parent.Find(pair[1])
		if a != b {
			parent[a] = b // 대표끼리 잇는다
			groups--
		}
	}
	return groups
}

func main() {
	fmt.Println(groupCount(6, [][]int{{0, 1}, {2, 3}, {1, 3}, {0, 2}}))
}
