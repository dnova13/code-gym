package main

import (
	"fmt"
	"reflect"
)

type Age int

type User struct {
	Name   string `label:"이름"`
	Age    Age    `label:"나이"`
	secret string
}

func dump(x any) {
	v := reflect.ValueOf(x)
	if v.Kind() == reflect.Pointer { // 주소면 따라간다
		v = v.Elem()
	}
	t := v.Type()
	fmt.Println(t.Name(), t.Kind())
	for i := range t.NumField() {
		f := t.Field(i)
		if !f.IsExported() { // 소문자 필드는 볼 수 없다
			continue
		}
		fmt.Printf("  %s(%s) = %v, 종류 %s\n", f.Name, f.Tag.Get("label"), v.Field(i).Interface(), f.Type.Kind())
	}
}

func main() {
	u := User{"kim", 20, "비밀"}
	dump(u)

	reflect.ValueOf(&u).Elem().FieldByName("Name").SetString("lee") // 주소를 넘겨야 바꿀 수 있다
	fmt.Println(u.Name)
	fmt.Println(reflect.DeepEqual([]int{1, 2}, []int{1, 2}))
}
