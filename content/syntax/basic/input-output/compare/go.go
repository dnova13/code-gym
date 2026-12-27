package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	fmt.Print("한 줄에 ")
	fmt.Println("이어서")
	fmt.Printf("%5d|%05d|%.2f|%-5s|\n", 42, 42, 3.14159, "kim")
	fmt.Printf("%v %+v %T\n", []int{1}, struct{ N int }{1}, 1.5) // 값, 이름까지, 타입

	scanner := bufio.NewScanner(os.Stdin)
	if scanner.Scan() {
		fmt.Println("읽은 줄:", scanner.Text())
	} else {
		fmt.Println("(입력 없음)")
	}
}
