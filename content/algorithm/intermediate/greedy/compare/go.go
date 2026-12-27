package main

import "fmt"

func coins(amount int, unit []int) []int {
	var picked []int
	for _, u := range unit { // 큰 것부터
		for ; amount >= u; amount -= u {
			picked = append(picked, u)
		}
	}
	return picked
}

func main() {
	fmt.Println(coins(780, []int{500, 100, 50, 10}))
}
