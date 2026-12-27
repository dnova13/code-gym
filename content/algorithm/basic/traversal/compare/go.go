package main

import "fmt"

func isPalindrome(s string) bool {
	for l, r := 0, len(s)-1; l < r; l, r = l+1, r-1 { // 양쪽 끝에서 가운데로
		if s[l] != s[r] {
			return false
		}
	}
	return true
}

func main() {
	fmt.Println(isPalindrome("racecar"))
	fmt.Println(isPalindrome("abca"))
}
