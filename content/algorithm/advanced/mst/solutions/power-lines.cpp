#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int power_lines(int n, std::vector<std::vector<int>>& lines) {
    // <solve> return -1;
    std::vector<int> parent(n);
    std::iota(parent.begin(), parent.end(), 0);
    auto find = [&](int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    std::sort(lines.begin(), lines.end(), [](const auto& x, const auto& y) { return ⟦x[2] < y[2]⟧; }); // 싼 것부터
    int total = 0, picked = 0;
    for (const auto& line : lines) {
        int a = find(line[0]), b = find(line[1]);
        if (⟦a == b⟧) continue; // 이미 이어져 있다
        ⟦parent[a] = b⟧;
        total += line[2];
        picked++;
    }
    return picked == ⟦n - 1⟧ ? total : -1;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int m;
    std::cin >> m;
    std::vector<std::vector<int>> lines(m, std::vector<int>(3));
    for (auto& row : lines) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << power_lines(n, lines) << "\n";
}
