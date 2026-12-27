package main

import (
	"errors"
	"fmt"
)

func grade(score int) (string, error) {
	switch {
	case score < 0 || score > 100:
		return "", errors.New("점수는 0~100")
	case score >= 90:
		return "A", nil
	case score >= 80:
		return "B", nil
	}
	return "C", nil
}

func main() {
	// 표로 적기: 진짜 테스트에서는 for 안에서 t.Run(tt.name, …)을 부른다
	tests := []struct {
		name    string
		score   int
		want    string
		wantErr bool
	}{
		{"딱 90점", 90, "A", false},
		{"하나 모자란 89점", 89, "B", false},
		{"0점", 0, "C", false},
		{"넘친 101점", 101, "", true},
	}
	for _, tt := range tests {
		got, err := grade(tt.score)
		if got != tt.want || (err != nil) != tt.wantErr {
			fmt.Printf("실패 %s: got %q, want %q\n", tt.name, got, tt.want)
			continue
		}
		fmt.Println("통과", tt.name)
	}
}
