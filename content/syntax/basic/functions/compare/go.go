package main

import (
	"errors"
	"fmt"
)

func add(a, b int) int { // 타입이 같으면 한 번만 적는다
	return a + b
}

func sum(nums ...int) int {
	total := 0
	for _, n := range nums {
		total += n
	}
	return total
}

func divide(a, b int) (int, error) { // 결과와 에러를 함께 반환
	if b == 0 {
		return 0, errors.New("0으로 나눌 수 없음")
	}
	return a / b, nil
}

func main() {
	nums := []int{1, 2, 3}
	fmt.Println(add(2, 3), sum(1, 2), sum(nums...)) // 슬라이스를 펼쳐서 넘기기
	q, err := divide(7, 2)
	fmt.Println(q, err)
	_, err = divide(1, 0)
	fmt.Println(err)
}
