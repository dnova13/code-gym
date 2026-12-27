#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int join_cost(int n, int k, const std::vector<std::vector<int>>& cables) {
    // <solve> return -1;
    std::vector<int> parent(n + 1);
    std::iota(parent.begin(), parent.end(), 0);
    auto find = [&](int x) { // 무리의 대표
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    };
    auto sorted = cables;
    std::sort(sorted.begin(), sorted.end(), [](const auto& x, const auto& y) { return ⟦x[2] < y[2]⟧; }); // 싼 줄부터
    int groups = n, total = 0;
    for (const auto& cable : sorted) {
        if (⟦groups == k⟧) break; // 무리가 k개가 되면 멈춘다
        int a = find(cable[0]), b = find(cable[1]);
        if (⟦a == b⟧) continue; // 이미 이어졌다
        parent[a] = b;
        total += ⟦cable[2]⟧;
        ⟦groups--⟧;
    }
    return total;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int m;
    std::cin >> m;
    int k;
    std::cin >> k;
    std::vector<std::vector<int>> cables(m, std::vector<int>(3));
    for (auto& row : cables) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << join_cost(n, k, cables) << "\n";
}
