package main

import (
	"fmt"
	"sync"
	"time"
)

func load(id int) int {
	time.Sleep(100 * time.Millisecond)
	return id * 10
}

func main() {
	ch := make(chan int)
	for id := 1; id <= 2; id++ {
		go func() { ch <- load(id) }() // 고루틴 시작, 결과는 채널로
	}
	fmt.Println(<-ch + <-ch)

	var wg sync.WaitGroup
	results := make([]int, 3)
	for i := range results {
		wg.Add(1)
		go func() {
			defer wg.Done()
			results[i] = load(i + 1) // 서로 다른 칸에 쓰면 안전하다
		}()
	}
	wg.Wait()
	fmt.Println(results)
}
