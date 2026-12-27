package main

import (
	"bufio"
	"fmt"
	"os"
)

// fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
func failTable(s string) []int {
	fail, k := make([]int, len(s)), 0
	for i := 1; i < len(s); i++ {
		for k > 0 && s[i] != s[k] {
			k = fail[k-1]
		}
		if s[i] == s[k] {
			k++
		}
		fail[i] = k
	}
	return fail
}

func countWord(text string, word string) int {
	// <solve> return -1
	fail := failTable(word)
	k, count := 0, 0 // k: 지금까지 맞은 글자 수
	for i := range len(text) {
		for k > 0 && ⟦text[i] != word[k]⟧ {
			k = ⟦fail[k-1]⟧ // text는 되돌아가지 않고 word만 당긴다
		}
		if text[i] == word[k] {
			k++
		}
		if ⟦k == len(word)⟧ {
			count++
			k = ⟦fail[k-1]⟧ // 겹쳐서 나오는 것도 찾으려고 이어 간다
		}
	}
	return count
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var text string
	fmt.Fscan(in, &text)
	var word string
	fmt.Fscan(in, &word)
	fmt.Println(countWord(text, word))
}
