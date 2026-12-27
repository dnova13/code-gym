package main

import (
	"fmt"
	"math"
)

func main() {
	i := 42                  // int
	var big int64 = 9_000_000_000
	d := 3.5                 // float64
	ok := i > 0              // bool
	ch := '가'                // rune: 글자 하나
	s := "안녕"

	fmt.Println(i, big, d, ok, string(ch), s)
	fmt.Println(len(s), len([]rune(s))) // 바이트 수 6, 글자 수 2
	fmt.Printf("%T %T %T\n", i, d, ch)  // rune은 int32의 다른 이름
	fmt.Println(math.MaxInt32)
}
