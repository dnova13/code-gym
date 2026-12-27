#include <algorithm>
#include <climits>
#include <iostream>
#include <vector>

std::vector<int> meeting_town(int n, const std::vector<std::vector<int>>& roads) {
    // <solve> return {};
    std::vector<std::vector<int>> d(n, std::vector<int>(n, 1000000)); // 답보다 큰 수
    for (int i = 0; i < n; i++) d[i][i] = ⟦0⟧;
    for (const auto& road : roads) {
        int a = road[0], b = road[1];
        d[a][b] = d[b][a] = ⟦std::min(d[a][b], road[2])⟧;
    }
    for (int ⟦k⟧ = 0; k < n; k++) { // 거쳐 가는 마을이 맨 바깥
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) d[i][j] = std::min(d[i][j], ⟦d[i][k] + d[k][j]⟧);
        }
    }
    std::vector<int> best{-1, INT_MAX};
    for (int i = 0; i < n; i++) {
        int worst = *std::⟦max_element⟧(d[i].begin(), d[i].end());
        if (⟦worst < best[1]⟧) best = {i, worst};
    }
    return best;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int m;
    std::cin >> m;
    std::vector<std::vector<int>> roads(m, std::vector<int>(3));
    for (auto& row : roads) {
        for (int& x : row) std::cin >> x;
    }
    for (const auto& x : meeting_town(n, roads)) std::cout << x << " ";
    std::cout << "\n";
}
