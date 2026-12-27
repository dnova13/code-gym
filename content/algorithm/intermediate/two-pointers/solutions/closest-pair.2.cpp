    // 0에서 가까운 순서로 늘어놓으면 답은 이웃한 두 수다
    std::sort(a.begin(), a.end(), [](int x, int y) { return std::abs(x) < std::abs(y); });
    int best = INT_MAX;
    for (std::size_t i = 1; i < a.size(); i++) {
        best = std::min(best, std::abs(a[i - 1] + a[i]));
    }
    return best;
