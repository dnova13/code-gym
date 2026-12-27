package main

import (
	"bufio"
	"fmt"
	"os"
)

func kthNumber(k int, a []int) int {
	// <solve> return -1
	left, right, target := 0, len(a)-1, ⟦k-1⟧ // 0부터 세는 자리
	for left < right {
		pivot, i, j := a[(left+right)/2], left, right
		for i <= j { // 기준보다 작은 것은 왼쪽, 큰 것은 오른쪽으로
			for a[i] < pivot {
				i++
			}
			for ⟦a[j] > pivot⟧ {
				j--
			}
			if i <= j {
				a[i], a[j] = ⟦a[j], a[i]⟧
				i++
				j--
			}
		}
		if target <= j { // 답이 있는 쪽만 남긴다
			⟦right = j⟧
		} else if target >= i {
			⟦left = i⟧
		} else {
			break // 기준과 같은 값들 사이
		}
	}
	return a[target]
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var k int
	fmt.Fscan(in, &k)
	a := make([]int, n)
	for i := range a {
		fmt.Fscan(in, &a[i])
	}
	fmt.Println(kthNumber(k, a))
}
