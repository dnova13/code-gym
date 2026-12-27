package main

import "fmt"

type User struct {
	Name string
	City *string // 없을 수도 있는 값은 포인터로
}

func find(id int) (*User, bool) { // 찾았는지를 함께 알려준다
	city := "서울"
	users := map[int]*User{1: {"kim", &city}, 2: {"lee", nil}}
	u, ok := users[id]
	return u, ok
}

func main() {
	for id := 1; id <= 3; id++ {
		u, ok := find(id)
		if !ok {
			fmt.Println(id, "없는 사용자")
			continue
		}
		city := "모름"
		if u.City != nil {
			city = *u.City
		}
		fmt.Println(id, u.Name, city)
	}
}
