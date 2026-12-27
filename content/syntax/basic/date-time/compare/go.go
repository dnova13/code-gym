package main

import (
	"fmt"
	"time"
)

func main() {
	day := time.Date(2026, time.January, 30, 0, 0, 0, 0, time.UTC)
	fmt.Println(day.AddDate(0, 0, 3).Format("2006-01-02")) // 형식은 이 날짜로 적는다
	fmt.Println(day.AddDate(0, 1, 0).Format("2006-01-02")) // 2월 30일이 없어 3월로 넘어간다
	fmt.Println(day.Weekday())

	end, err := time.Parse("2006-01-02", "2026-03-01")
	if err != nil {
		panic(err)
	}
	fmt.Println(end.After(day))
	fmt.Println(int(end.Sub(day).Hours() / 24))

	fmt.Println(90 * time.Minute) // 기간에는 단위를 곱한다
}
