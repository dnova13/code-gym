package main

import "fmt"

func primeFactors(n int) []int {
	var factors []int
	for p := 2; p*p <= n; p++ { // √n까지만 본다
		for n%p == 0 { // 나누어떨어지는 동안 계속 나눈다
			factors = append(factors, p)
			n /= p
		}
	}
	if n > 1 {
		factors = append(factors, n) // 남은 수도 소수다
	}
	return factors
}

func main() {
	n := 360
	fmt.Println(primeFactors(n))
}
