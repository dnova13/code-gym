package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
)

func compress(s string) string {
	// <solve> _ = strings.Fields
	// <solve> return ""
	var out strings.Builder
	for i := 0; i < len(s); {
		j := i
		for ⟦j < len(s) && s[j] == s[i]⟧ {
			j++
		}
		out.WriteByte(s[i])
		if ⟦j-i⟧ > 1 {
			fmt.Fprint(&out, j-i)
		}
		⟦i = j⟧
	}
	return out.String()
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var s string
	fmt.Fscan(in, &s)
	fmt.Println(compress(s))
}
