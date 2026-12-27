package main

import "fmt"

func main() {
	for i := range 3 { // 0 1 2
		fmt.Print(i, " ")
	}
	for i := 3; i >= 1; i-- {
		fmt.Print(i, " ")
	}
	fmt.Println()

	names := []string{"kim", "lee"}
	for i, name := range names { // 번호와 값
		fmt.Println(i, name)
	}

	n := 10
	for n > 1 { // while 대신 for
		n /= 2
	}
	fmt.Println(n)

outer:
	for a := 1; a < 10; a++ {
		for b := 1; b < 10; b++ {
			if a*b == 42 {
				fmt.Println(a, "x", b)
				break outer // 바깥 반복까지 끝낸다
			}
		}
	}
}
