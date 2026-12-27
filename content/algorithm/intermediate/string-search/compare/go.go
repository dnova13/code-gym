package main

import "fmt"

func failTable(s string) []int {
	fail, k := make([]int, len(s)), 0 // k: 지금 앞부분과 같은 글자 수
	for i := 1; i < len(s); i++ {
		for k > 0 && s[i] != s[k] {
			k = fail[k-1] // 어긋나면 처음이 아니라 여기부터 다시 맞춘다
		}
		if s[i] == s[k] {
			k++
		}
		fail[i] = k // s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
	}
	return fail
}

func main() {
	s := "abcabda"
	fmt.Println(failTable(s))
}
