package main

import (
	"errors"
	"fmt"
)

var ErrNotEnough = errors.New("잔액이 부족합니다") // 비교할 수 있는 에러 값

func withdraw(balance, amount int) (int, error) { // 에러는 마지막 반환값
	if amount <= 0 {
		return 0, fmt.Errorf("잘못된 금액: %d", amount)
	}
	if amount > balance {
		return 0, fmt.Errorf("%d 출금: %w", amount, ErrNotEnough) // %w로 감싼다
	}
	return balance - amount, nil
}

func main() {
	defer fmt.Println("끝") // 함수가 끝날 때 실행된다
	for _, amount := range []int{30, 200, -1} {
		left, err := withdraw(100, amount)
		if errors.Is(err, ErrNotEnough) {
			fmt.Println("부족:", err)
			continue
		}
		if err != nil {
			fmt.Println(err)
			continue
		}
		fmt.Println(left)
	}
}
