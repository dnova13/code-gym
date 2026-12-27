package main // 실행할 프로그램은 main 패키지

import (
	"fmt"
	"math"
	str "strings" // 별명
)

func main() {
	fmt.Println(math.Sqrt(16)) // 늘 패키지 이름을 앞에 붙인다
	fmt.Println(str.ToUpper("go"))
	fmt.Println(math.Pi > 3) // 대문자로 시작하는 이름만 보인다
}
