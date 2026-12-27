package main

import (
	"bufio"
	"fmt"
	"os"
)

func minJumps(reach []int) int {
	// <solve> return -1
	count, end, far := 0, 0, 0 // end: 지금 횟수로 갈 수 있는 끝, far: 한 번 더 뛰면 갈 수 있는 끝
	for i := 0; i < ⟦len(reach)-1⟧; i++ {
		far = max(far, ⟦i+reach[i]⟧)
		if i == ⟦end⟧ {
			if ⟦far == i⟧ { // 더 나아가지 못한다
				return -1
			}
			count++
			end = ⟦far⟧
		}
	}
	return count
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	reach := make([]int, n)
	for i := range reach {
		fmt.Fscan(in, &reach[i])
	}
	fmt.Println(minJumps(reach))
}
