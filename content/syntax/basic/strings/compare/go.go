package main

import (
	"fmt"
	"strings"
)

func main() {
	raw := "  apple,banana,kiwi  "
	parts := strings.Split(strings.TrimSpace(raw), ",")
	fmt.Println(strings.Join(parts, " / "))

	name := "kim"
	fmt.Println(strings.ToUpper(name), len(name), name[:2])
	fmt.Println(fmt.Sprintf("%.2f", 3.14159))

	fmt.Println(strings.Contains(raw, "an"))
	fmt.Println(strings.ReplaceAll("a-b-a", "a", "x"))

	for i, r := range "한글" { // 글자 단위로 돈다. i는 바이트 위치
		fmt.Println(i, string(r))
	}
}
