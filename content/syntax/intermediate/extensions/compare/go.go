package main

import (
	"fmt"
	"strings"
)

type Text string // 새 타입을 만들어야 메서드를 붙일 수 있다

func (t Text) Shout() string { return strings.ToUpper(string(t)) + "!" }

type Handler func(string) string

func logged(name string, next Handler) Handler { // 미들웨어
	return func(in string) string {
		fmt.Println(name, "시작")
		out := next(in)
		fmt.Println(name, "끝")
		return out
	}
}

func main() {
	fmt.Println(Text("hi").Shout())

	hello := func(name string) string { return "안녕, " + name }
	h := logged("바깥", logged("안쪽", hello))
	fmt.Println(h("kim"))
}
