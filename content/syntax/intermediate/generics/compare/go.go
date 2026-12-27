package main

import (
	"cmp"
	"fmt"
)

type Box[T any] struct{ Value T }

func (b Box[T]) Get() T { return b.Value } // 메서드는 구조체의 T만 쓴다

func MapBox[T, R any](b Box[T], f func(T) R) Box[R] { // 새 타입이 필요하면 함수로
	return Box[R]{f(b.Value)}
}

func Biggest[T cmp.Ordered](items []T) T { // 비교할 수 있는 타입만
	best := items[0]
	for _, item := range items {
		if item > best {
			best = item
		}
	}
	return best
}

type Number interface{ ~int | ~float64 } // 직접 만든 조건

func Sum[T Number](nums ...T) (total T) {
	for _, n := range nums {
		total += n
	}
	return
}

func main() {
	b := MapBox(Box[int]{3}, func(n int) string { return fmt.Sprint("숫자 ", n) })
	fmt.Println(b.Get())
	fmt.Println(Biggest([]int{3, 9, 4}), Biggest([]string{"b", "a"}))
	fmt.Println(Sum(1, 2), Sum(1.5, 2.5))
}
