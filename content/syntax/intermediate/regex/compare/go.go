package main

import (
	"fmt"
	"regexp"
)

// 한 번만 만들어 두고 쓴다. 패턴이 틀리면 바로 멈춘다
var number = regexp.MustCompile(`\d+`)

func main() {
	text := "사과 3개, 배 12개"
	fmt.Println(number.MatchString(text))                           // 일부라도 있나
	fmt.Println(regexp.MustCompile(`^\d+$`).MatchString("12"))      // 전체가 맞나
	fmt.Println(number.FindAllString(text, -1))                     // -1은 모두
	fmt.Println(number.ReplaceAllString(text, "N"))

	m := regexp.MustCompile(`(\S+) (\d+)개`).FindStringSubmatch(text)
	fmt.Println(m[1] + "=" + m[2]) // 0번은 전체, 1번부터 묶음
	fmt.Println(number.Split("a1b22c", -1))
}
