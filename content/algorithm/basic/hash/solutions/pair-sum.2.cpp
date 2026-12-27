    // 먼저 전부 세어 두고 짝을 더한다. 짝마다 두 번 세므로 반으로 나눈다
    std::unordered_map<int, int> counts;
    for (int x : a) counts[x]++;
    long long pairs = 0;
    for (int x : a) {
        auto found = counts.find(target - x);
        if (found != counts.end()) pairs += found->second;
        if (x * 2 == target) pairs--; // 자기 자신은 짝이 아니다
    }
    return pairs / 2;
