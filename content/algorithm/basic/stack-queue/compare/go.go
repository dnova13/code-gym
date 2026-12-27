package main

import "fmt"

func lastPerson(n int, k int) int {
	line := []int{} // 둥글게 앉아 k번째마다 나간다
	for i := 1; i <= n; i++ {
		line = append(line, i)
	}
	for len(line) > 1 {
		for range k - 1 {
			line = append(line[1:], line[0]) // 맨 뒤로 보낸다
		}
		line = line[1:]
	}
	return line[0]
}

func main() {
	fmt.Println(lastPerson(7, 3))
}
