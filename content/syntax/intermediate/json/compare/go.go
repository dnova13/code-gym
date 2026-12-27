package main

import (
	"encoding/json"
	"fmt"
)

type User struct {
	Name string   `json:"name"`
	Age  int      `json:"age"`
	Tags []string `json:"tags"`
	Memo *string  `json:"memo,omitempty"` // 비어 있으면 뺀다
}

func main() {
	data, err := json.Marshal(User{Name: "kim", Age: 20, Tags: []string{"a", "b"}})
	if err != nil {
		panic(err)
	}
	fmt.Println(string(data))

	var user User
	err = json.Unmarshal([]byte(`{"name":"lee","age":31,"extra":1}`), &user) // 모르는 이름은 무시한다
	fmt.Println(user.Name, user.Age, err)

	var free map[string]any // 모양을 모를 때
	json.Unmarshal([]byte(`{"n": 1}`), &free)
	fmt.Printf("%v %T\n", free["n"], free["n"])
}
