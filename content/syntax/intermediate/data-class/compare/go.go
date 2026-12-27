package main

import "fmt"

type User struct {
	Name string
	Age  int
}

func main() {
	a := User{"kim", 20}
	fmt.Printf("%v %+v\n", a, a) // %+v는 필드 이름까지
	fmt.Println(a == User{"kim", 20})

	b := a // 구조체는 대입하면 통째로 복사된다
	b.Age = 21
	fmt.Println(a.Age, b.Age)

	seen := map[User]bool{a: true} // 비교할 수 있으면 맵의 키로 쓸 수 있다
	fmt.Println(seen[User{"kim", 20}])
}
