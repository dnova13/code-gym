package main

import (
	"bufio"
	"errors"
	"fmt"
	"os"
)

func main() {
	os.WriteFile("memo.txt", []byte("우유\n빵\n"), 0o644) // 새로 쓰기

	out, err := os.OpenFile("memo.txt", os.O_APPEND|os.O_WRONLY, 0o644)
	if err != nil {
		panic(err)
	}
	fmt.Fprintln(out, "사과") // 뒤에 이어 쓰기
	out.Close()

	file, err := os.Open("memo.txt")
	if err != nil {
		panic(err)
	}
	defer file.Close() // 함수가 끝날 때 닫는다
	scanner := bufio.NewScanner(file)
	for scanner.Scan() {
		fmt.Println("-", scanner.Text())
	}

	_, err = os.ReadFile("none.txt")
	fmt.Println(errors.Is(err, os.ErrNotExist))
}
