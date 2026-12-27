package main

import (
	"fmt"
	"sync"
	"sync/atomic"
)

type Counter struct {
	mu     sync.Mutex // 아래 값을 지킨다
	counts map[string]int
}

func (c *Counter) Add(key string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.counts[key]++
}

func main() {
	c := Counter{counts: map[string]int{}}
	var total atomic.Int64
	var once sync.Once
	var wg sync.WaitGroup

	for i := range 1000 {
		wg.Add(1) // 고루틴을 띄우기 전에
		go func() {
			defer wg.Done()
			once.Do(func() { fmt.Println("준비는 한 번만") })
			c.Add([]string{"짝", "홀"}[i%2])
			total.Add(1)
		}()
	}
	wg.Wait() // 모두 끝날 때까지
	fmt.Println(c.counts, total.Load())
}
