package main

import "fmt"

type SumTree struct {
	size int
	tree []int
}

func NewSumTree(a []int) *SumTree {
	size := 1
	for size < len(a) { // n 이상인 2의 거듭제곱
		size *= 2
	}
	t := &SumTree{size, make([]int, 2*size)}
	for i, x := range a {
		t.Set(i, x)
	}
	return t
}

func (t *SumTree) Set(at, value int) {
	i := at + t.size
	t.tree[i] = value
	for i /= 2; i >= 1; i /= 2 {
		t.tree[i] = t.tree[2*i] + t.tree[2*i+1]
	}
}

func (t *SumTree) Sum(from, to int) int { // 양 끝을 포함
	total := 0
	for l, r := from+t.size, to+t.size+1; l < r; l, r = l/2, r/2 {
		if l%2 == 1 {
			total += t.tree[l]
			l++
		}
		if r%2 == 1 {
			r--
			total += t.tree[r]
		}
	}
	return total
}

func sums(a []int) []int {
	tree := NewSumTree(a)
	before := tree.Sum(1, 3)
	tree.Set(1, 5)
	return []int{before, tree.Sum(1, 3), tree.Sum(0, 1)}
}

func main() {
	fmt.Println(sums([]int{3, 1, 4, 6}))
}
