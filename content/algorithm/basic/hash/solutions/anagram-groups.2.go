	// 글자를 정렬한 단어끼리 다시 정렬하면 같은 것이 모인다
	sorted := []string{}
	for _, w := range words {
		letters := []byte(w)
		slices.Sort(letters)
		sorted = append(sorted, string(letters))
	}
	slices.Sort(sorted)
	return len(slices.Compact(sorted))
