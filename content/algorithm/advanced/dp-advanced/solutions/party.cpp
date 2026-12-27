#include <algorithm>
#include <array>
#include <iostream>
#include <vector>

int best_party(const std::vector<int>& boss, const std::vector<int>& joy) {
    // <solve> return -1;
    std::vector<std::array<int, 2>> dp(boss.size()); // dp[i][1]: i가 올 때, dp[i][0]: i가 안 올 때 i 아래의 가장 큰 합
    for (int i = static_cast<int>(boss.size()) - 1; i >= 0; i--) { // 부하가 늘 뒤에 있으니 부하부터 정해진다
        dp[i][1] += ⟦joy[i]⟧;
        if (i == 0) break;
        auto& up = dp[boss[i] - 1];
        up[1] += ⟦dp[i][0]⟧; // 상사가 오면 나는 못 온다
        up[0] += ⟦std::max(dp[i][0], dp[i][1])⟧; // 상사가 안 오면 나는 마음대로
    }
    return std::max(dp[0][0], dp[0][1]);
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> boss(n);
    for (auto& x : boss) std::cin >> x;
    std::vector<int> joy(n);
    for (auto& x : joy) std::cin >> x;
    std::cout << best_party(boss, joy) << "\n";
}
