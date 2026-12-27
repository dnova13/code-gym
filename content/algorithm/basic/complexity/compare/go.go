package main

import "fmt"

func isPrime(x int) bool {
	if x < 2 {
		return false
	}
	for d := 2; d*d <= x; d++ { // √x까지만 보면 된다
		if x%d == 0 {
			return false
		}
	}
	return true
}

func main() {
	fmt.Println(isPrime(97))
	fmt.Println(isPrime(91))
}
