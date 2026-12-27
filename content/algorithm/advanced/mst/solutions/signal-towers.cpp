#include <algorithm>
#include <climits>
#include <iostream>
#include <vector>

int connect_towers(const std::vector<std::vector<int>>& spots) {
    // <solve> return -1;
    int n = static_cast<int>(spots.size()), total = 0;
    std::vector<int> cost(n, INT_MAX); // 덩어리에서 그 탑까지의 가장 싼 선 하나
    std::vector<bool> joined(n);
    cost[0] = ⟦0⟧;
    for (int round = 0; round < n; round++) {
        int at = -1;
        for (int i = 0; i < n; i++) if (⟦!joined[i]⟧ && (at == -1 || cost[i] < cost[at])) at = i;
        joined[at] = ⟦true⟧;
        total += ⟦cost[at]⟧;
        for (int i = 0; i < n; i++) {
            int line = std::abs(spots[at][0] - spots[i][0]) + std::abs(spots[at][1] - spots[i][1]);
            cost[i] = std::min(cost[i], ⟦line⟧); // 합이 아니라 선 하나
        }
    }
    return total;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<std::vector<int>> spots(n, std::vector<int>(2));
    for (auto& row : spots) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << connect_towers(spots) << "\n";
}
