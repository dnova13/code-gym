package main

import (
	"fmt"
	"iter"
	"sync"
)

func fibonacci() iter.Seq[int] { // for range로 돌 수 있는 함수 (Go 1.23)
	return func(yield func(int) bool) {
		a, b := 0, 1
		for {
			if !yield(a) { // 부른 쪽이 멈추면 거짓이 온다
				return
			}
			a, b = b, a+b
		}
	}
}

func main() {
	config := sync.OnceValue(func() string { // 한 번만 계산한다
		fmt.Println("설정 읽기")
		return "운영"
	})
	fmt.Println("시작")
	fmt.Println(config(), config())

	for n := range fibonacci() {
		if n > 50 {
			fmt.Println(n)
			break
		}
	}
}
