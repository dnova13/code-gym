package main

import (
	"fmt"
	"time"
)

func emit(values ...int) <-chan int {
	ch := make(chan int)
	go func() {
		defer close(ch) // 보내는 쪽이 닫는다
		for _, v := range values {
			ch <- v
		}
	}()
	return ch
}

func main() {
	a, b := emit(1, 2, 3), emit(10, 20)
	sum := 0
	for a != nil || b != nil { // 두 채널을 하나처럼 받는다
		select {
		case v, ok := <-a:
			if !ok {
				a = nil // 끝난 채널은 빼낸다
				continue
			}
			sum += v
		case v, ok := <-b:
			if !ok {
				b = nil
				continue
			}
			sum += v
		}
	}
	fmt.Println(sum)

	slow := make(chan string)
	select {
	case s := <-slow:
		fmt.Println(s)
	case <-time.After(20 * time.Millisecond):
		fmt.Println("시간 초과")
	}

	box := make(chan int, 1)
	for i := range 2 {
		select {
		case box <- i:
			fmt.Println("넣음")
		default: // 자리가 없으면 기다리지 않는다
			fmt.Println("가득 참")
		}
	}
}
