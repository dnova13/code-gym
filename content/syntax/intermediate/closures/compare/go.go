package main

import "fmt"

func discount(percent int) func(int) int {
	return func(price int) int { return price * (100 - percent) / 100 }
}

func counter() func() int {
	count := 0
	return func() int {
		count++ // 바깥 변수를 바꾼다
		return count
	}
}

func main() {
	sale := discount(10)
	fmt.Println(sale(1000), sale(500))

	a, b := counter(), counter()
	a()
	fmt.Println(a(), b())

	var funcs []func() int
	for i := range 3 { // Go 1.22부터 돌 때마다 새 i
		funcs = append(funcs, func() int { return i })
	}
	for _, f := range funcs {
		fmt.Print(f(), " ")
	}
	fmt.Println()
}
