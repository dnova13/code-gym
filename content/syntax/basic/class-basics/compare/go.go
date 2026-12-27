package main

import "fmt"

type Account struct {
	Owner   string
	balance int // 소문자로 시작하면 패키지 밖에서 볼 수 없다
}

// 생성자 문법이 없어서 New로 시작하는 함수를 만든다
func NewAccount(owner string, balance int) *Account {
	return &Account{Owner: owner, balance: balance}
}

func (a *Account) Deposit(amount int) { // 값을 바꾸려면 포인터로 받는다
	a.balance += amount
}

func (a *Account) String() string { // Println이 이 글을 보여준다
	return fmt.Sprintf("%s: %d", a.Owner, a.balance)
}

func main() {
	a := NewAccount("kim", 100)
	a.Deposit(50)
	fmt.Println(a)
}
