package main

import (
	"encoding/json"
	"fmt"
)

type Account struct {
	Owner   string // 대문자: 다른 패키지에서도 보인다
	balance int    // 소문자: 이 패키지 안에서만
}

func (a *Account) Deposit(amount int) { a.balance += amount }
func (a Account) Balance() int        { return a.balance } // 읽기만 열어 준다

func main() {
	a := Account{Owner: "kim"}
	a.Deposit(100)
	fmt.Println(a.Owner, a.Balance())

	b, _ := json.Marshal(a)
	fmt.Println(string(b)) // 소문자 필드는 빠진다
}
