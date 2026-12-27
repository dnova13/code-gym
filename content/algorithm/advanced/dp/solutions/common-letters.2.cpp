    // 바로 앞 줄만 있으면 된다
    std::vector<int> before(b.size() + 1);
    for (char x : a) {
        std::vector<int> now(b.size() + 1);
        for (std::size_t j = 1; j <= b.size(); j++) {
            now[j] = x == b[j - 1] ? before[j - 1] + 1 : std::max(before[j], now[j - 1]);
        }
        before = now;
    }
    return before.back();
