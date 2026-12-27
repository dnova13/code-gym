    // times가 곧 큐이므로 시작 위치만 옮긴다
    std::vector<int> counts;
    std::size_t start = 0;
    for (std::size_t i = 0; i < times.size(); i++) {
        while (times[start] < times[i] - span) start++;
        counts.push_back(static_cast<int>(i - start + 1));
    }
    return counts;
