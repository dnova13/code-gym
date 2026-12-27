#include <algorithm>
#include <iostream>
#include <vector>

int shortest_tour(int n, const std::vector<std::vector<int>>& dist) {
    // <solve> return -1;
    const int full = 1 << n, far = 1'000'000'000;
    std::vector dp(full, std::vector<int>(n, far)); // dp[들른 곳들][지금 있는 곳]: 가장 짧은 거리
    dp[⟦1⟧][0] = 0; // 0번 집에만 들렀다
    for (int seen = 1; seen < full; seen++) {
        for (int now = 0; now < n; now++) {
            if (dp[seen][now] == far) continue;
            for (int to = 0; to < n; to++) {
                if (⟦seen >> to & 1⟧) continue; // 이미 들렀다
                int& next = dp[⟦seen | 1 << to⟧][to];
                next = std::min(next, dp[seen][now] + ⟦dist[now][to]⟧);
            }
        }
    }
    return *std::min_element(dp[⟦full - 1⟧].begin(), dp[full - 1].end());
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<std::vector<int>> dist(n, std::vector<int>(n));
    for (auto& row : dist) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << shortest_tour(n, dist) << "\n";
}
