package main

import "fmt"

func insertionSort(a []int) []int {
	for i := 1; i < len(a); i++ {
		x, j := a[i], i-1 // x: 끼울 값
		for j >= 0 && a[j] > x { // 큰 것들을 뒤로 민다
			a[j+1] = a[j]
			j--
		}
		a[j+1] = x
	}
	return a
}

func main() {
	fmt.Println(insertionSort([]int{5, 2, 8, 1}))
}
