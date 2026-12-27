#include <functional>
#include <iostream>
#include <vector>

std::vector<int> count_papers(int n, const std::vector<std::vector<int>>& g) {
    // <solve> return {};
    std::vector<int> count(2);
    std::function<void(int, int, int)> cut = [&](int y, int x, int size) {
        bool same = true;
        for (int r = y; r < y + size && same; r++) {
            for (int c = x; c < x + size; c++) if (⟦g[r][c] != g[y][x]⟧) same = false;
        }
        if (same) {
            ⟦count[g[y][x]]++⟧;
            return;
        }
        int half = ⟦size / 2⟧;
        for (int i = 0; i < 4; i++) cut(⟦y + i / 2 * half⟧, x + i % 2 * half, half);
    };
    cut(0, 0, n);
    return count;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<std::vector<int>> g(n, std::vector<int>(n));
    for (auto& row : g) {
        for (int& x : row) std::cin >> x;
    }
    for (const auto& x : count_papers(n, g)) std::cout << x << " ";
    std::cout << "\n";
}
