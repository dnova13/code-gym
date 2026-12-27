package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
)

func unfold(s string) string {
	// <solve> _ = strings.Fields
	// <solve> return ""
	at := 0 // 모든 호출이 함께 쓰는 위치
	var read func() string
	read = func() string {
		var out strings.Builder
		count := 0
		for at < len(s) && s[at] != ⟦']'⟧ {
			c := s[at]
			at++
			switch {
			case c >= '0' && c <= '9':
				count = ⟦count*10⟧ + int(c-'0')
			case c == '[':
				out.WriteString(strings.Repeat(⟦read()⟧, count))
				at++ // 닫는 괄호를 건너뛴다
				count = ⟦0⟧
			default:
				out.WriteByte(c)
			}
		}
		return out.String()
	}
	return read()
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var s string
	fmt.Fscan(in, &s)
	fmt.Println(unfold(s))
}
