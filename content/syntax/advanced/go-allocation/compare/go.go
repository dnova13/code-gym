package main

import (
	"fmt"
	"slices"
	"strings"
	"testing"
)

func main() {
	var s []int
	last := -1
	for i := range 20 {
		s = append(s, i)
		if cap(s) != last { // 용량이 바뀔 때마다 새로 빌린 것이다
			last = cap(s)
			fmt.Print(last, " ")
		}
	}
	fmt.Println()

	slow := testing.AllocsPerRun(10, func() {
		text := ""
		for range 100 {
			text += "x" // 매번 새 문자열
		}
	})
	fast := testing.AllocsPerRun(10, func() {
		var b strings.Builder
		b.Grow(100) // 미리 잡는다
		for range 100 {
			b.WriteByte('x')
		}
		_ = b.String()
	})
	fmt.Println(slow > 50, fast <= 1)

	a := []int{1, 2, 3, 4}
	b := a[:2]
	b = append(b, 99) // a의 자리를 덮어쓴다
	fmt.Println(a, b)

	c := slices.Clone(a[:2]) // 따로 복사하면 안전하다
	c = append(c, -1)
	fmt.Println(a, c)
}
