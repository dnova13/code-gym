    // 구간에 든 글자를 표시하고, 겹치면 왼쪽부터 지운다
    std::vector<bool> seen(128);
    int l = 0, best = 0;
    for (int r = 0; r < static_cast<int>(s.size()); r++) {
        while (seen[s[r]]) seen[s[l++]] = false;
        seen[s[r]] = true;
        best = std::max(best, r - l + 1);
    }
    return best;
