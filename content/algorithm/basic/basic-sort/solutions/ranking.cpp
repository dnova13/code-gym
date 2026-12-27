#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

std::vector<int> ranking(const std::vector<std::vector<int>>& rows) {
    // <solve> return {};
    std::vector<int> ids(rows.size());
    std::⟦iota⟧(ids.begin(), ids.end(), 1);
    std::sort(ids.begin(), ids.end(), [&](int a, int b) {
        const auto &x = rows[a - 1], &y = rows[b - 1];
        if (x[0] != y[0]) return ⟦x[0] > y[0]⟧; // 많이 맞힌 쪽이 먼저
        if (x[1] != y[1]) return ⟦x[1] < y[1]⟧;
        return a < b;
    });
    return ids;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<std::vector<int>> rows(n, std::vector<int>(2));
    for (auto& row : rows) {
        for (int& x : row) std::cin >> x;
    }
    for (const auto& x : ranking(rows)) std::cout << x << " ";
    std::cout << "\n";
}
