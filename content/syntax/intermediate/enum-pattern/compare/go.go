package main

import "fmt"

type Level int

const (
	Unknown Level = iota // 0부터 하나씩 커진다
	Low
	High
)

func (l Level) String() string { return [...]string{"모름", "낮음", "높음"}[l] }

type Shape interface{ isShape() } // 이 메서드가 있는 것만 Shape

type Circle struct{ R int }
type Rect struct{ W, H int }

func (Circle) isShape() {}
func (Rect) isShape()   {}

func area(s Shape) int {
	switch v := s.(type) { // 타입에 따라 나눈다
	case Circle:
		return 3 * v.R * v.R
	case Rect:
		return v.W * v.H
	default: // 빠뜨린 것을 알려주지 않으므로 직접 막는다
		panic(fmt.Sprintf("모르는 도형: %T", v))
	}
}

func main() {
	var l Level
	fmt.Println(l, High, int(Low))
	fmt.Println(area(Circle{2}), area(Rect{3, 4}))
}
