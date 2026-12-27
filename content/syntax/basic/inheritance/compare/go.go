package main

import "fmt"

type Shape interface { // 약속. 구현한다고 적지 않아도 된다
	Area() float64
}

type Rect struct{ W, H float64 }

func (r Rect) Area() float64 { return r.W * r.H }

type Named struct {
	Rect // 임베딩: Rect의 필드와 메서드를 바로 쓸 수 있다
	Name string
}

func main() {
	n := Named{Rect{2, 3}, "내 사각형"}
	fmt.Println(n.Name, n.W, n.Area())

	shapes := []Shape{Rect{1, 2}, n} // 둘 다 Area가 있다
	total := 0.0
	for _, s := range shapes {
		total += s.Area()
	}
	fmt.Println(total)
}
