package main

import "fmt"

func power(base int, exp int) int {
	if exp == 0 { // 멈추는 조건
		return 1
	}
	half := power(base, exp/2) // 절반으로 줄인다
	if exp%2 == 0 {
		return half * half
	}
	return half * half * base
}

func main() {
	fmt.Println(power(3, 13))
}
