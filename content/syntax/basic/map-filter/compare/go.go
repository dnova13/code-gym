package main

import (
	"cmp"
	"fmt"
	"slices"
	"strings"
)

type User struct {
	Name string
	Age  int
}

func main() {
	users := []User{{"kim", 20}, {"lee", 15}, {"park", 32}}

	var adults []string // 고르고 바꾸는 일을 반복문 하나로 한다
	sum := 0
	for _, u := range users {
		sum += u.Age
		if u.Age >= 19 {
			adults = append(adults, u.Name)
		}
	}
	fmt.Println(adults, sum, strings.Join(adults, "/"))

	oldest := slices.MaxFunc(users, func(a, b User) int { return cmp.Compare(a.Age, b.Age) })
	fmt.Println(oldest.Name)
	fmt.Println(slices.ContainsFunc(users, func(u User) bool { return u.Age > 30 }))
}
