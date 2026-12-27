    // 정렬해서 앞의 날과 이어지는지 본다
    std::vector<int> sorted = days;
    std::sort(sorted.begin(), sorted.end());
    int best = 1, length = 1;
    for (std::size_t i = 1; i < sorted.size(); i++) {
        if (sorted[i] == sorted[i - 1]) continue;
        length = sorted[i] == sorted[i - 1] + 1 ? length + 1 : 1;
        best = std::max(best, length);
    }
    return best;
