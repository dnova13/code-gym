#include <iostream>
#include <numeric>
#include <vector>

int first_extra(int n, const std::vector<std::vector<int>>& cables) {
    // <solve> return -1;
    std::vector<int> parent(n);
    std::iota(parent.begin(), parent.end(), 0);
    auto find = [&](int x) {
        while (parent[x] != x) {
            parent[x] = ⟦parent[parent[x]]⟧;
            x = parent[x];
        }
        return ⟦x⟧;
    };
    for (std::size_t i = 0; i < cables.size(); i++) {
        int a = find(cables[i][0]), b = ⟦find(cables[i][1])⟧;
        if (⟦a == b⟧) return static_cast<int>(⟦i + 1⟧); // 이미 이어져 있다
        ⟦parent[a] = b⟧;
    }
    return 0;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int m;
    std::cin >> m;
    std::vector<std::vector<int>> cables(m, std::vector<int>(2));
    for (auto& row : cables) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << first_extra(n, cables) << "\n";
}
