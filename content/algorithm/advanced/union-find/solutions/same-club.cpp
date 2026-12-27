#include <iostream>
#include <numeric>
#include <vector>

std::vector<int> same_club(int n, const std::vector<std::vector<int>>& events) {
    // <solve> return {};
    std::vector<int> parent(n);
    std::⟦iota⟧(parent.begin(), parent.end(), 0); // 0, 1, 2, …
    auto find = [&](int x) { // 모임의 대표
        while (⟦parent[x] != x⟧) {
            parent[x] = ⟦parent[parent[x]]⟧;
            x = parent[x];
        }
        return x;
    };
    std::vector<int> out;
    for (const auto& event : events) {
        int a = find(event[1]), b = find(event[2]);
        if (event[0] == 0) ⟦parent[a] = b⟧;
        else out.push_back(⟦a == b⟧);
    }
    return out;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int q;
    std::cin >> q;
    std::vector<std::vector<int>> events(q, std::vector<int>(3));
    for (auto& row : events) {
        for (int& x : row) std::cin >> x;
    }
    for (const auto& x : same_club(n, events)) std::cout << x << "\n";
}
