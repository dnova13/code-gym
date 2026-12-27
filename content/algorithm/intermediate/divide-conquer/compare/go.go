package main

import "fmt"

func mergeSort(a []int) []int {
	if len(a) <= 1 {
		return a
	}
	left, right := mergeSort(a[:len(a)/2]), mergeSort(a[len(a)/2:]) // 나눠서 풀기
	out := make([]int, 0, len(a))
	for len(left) > 0 && len(right) > 0 { // 합치기: 맨 앞끼리 비교해 작은 것부터
		if left[0] <= right[0] {
			out, left = append(out, left[0]), left[1:]
		} else {
			out, right = append(out, right[0]), right[1:]
		}
	}
	return append(append(out, left...), right...)
}

func main() {
	fmt.Println(mergeSort([]int{5, 2, 8, 1, 6}))
}
