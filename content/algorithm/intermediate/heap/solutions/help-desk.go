package main

import (
	"bufio"
	"container/heap"
	"fmt"
	"os"
)

type Ticket struct{ priority, id int }
type Waiting []Ticket

func (w Waiting) Len() int { return len(w) }
func (w Waiting) Less(i, j int) bool {
	// <solve> return false
	if w[i].priority != w[j].priority {
		return ⟦w[i].priority > w[j].priority⟧
	}
	return ⟦w[i].id < w[j].id⟧
	// <end>
}
func (w Waiting) Swap(i, j int) { w[i], w[j] = w[j], w[i] }
func (w *Waiting) Push(x any)   { *w = append(*w, x.(Ticket)) }
func (w *Waiting) Pop() any {
	old := *w
	last := old[len(old)-1]
	*w = old[:len(old)-1]
	return last
}

func main() {
	in := bufio.NewReaderSize(os.Stdin, 1<<20)
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()

	waiting := &Waiting{}
	var n, kind, p, lastID int
	fmt.Fscan(in, &n)
	for ; n > 0; n-- {
		fmt.Fscan(in, &kind)
		if kind == 1 {
			fmt.Fscan(in, &p)
			lastID++
			heap.Push(waiting, Ticket{p, lastID})
		} else if waiting.Len() == 0 {
			fmt.Fprintln(out, 0)
		} else {
			fmt.Fprintln(out, heap.Pop(waiting).(Ticket).id)
		}
	}
}
