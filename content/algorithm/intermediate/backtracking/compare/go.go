package main

import "fmt"

func combinations(n int, k int) []string {
	var out []string
	picked := []int{}
	var pick func(int)
	pick = func(start int) {
		if len(picked) == k {
			text := ""
			for _, x := range picked {
				text += fmt.Sprint(x)
			}
			out = append(out, text)
			return
		}
		for x := start; x <= n; x++ {
			picked = append(picked, x)       // 넣기
			pick(x + 1)                      // 뒤에 있는 것만 후보로
			picked = picked[:len(picked)-1] // 되돌리기
		}
	}
	pick(1)
	return out
}

func main() {
	fmt.Println(combinations(4, 2))
}
