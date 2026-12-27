#include <algorithm>
#include <functional>
#include <iostream>
#include <numeric>
#include <vector>

int cheapest(int n, const std::vector<std::vector<int>>& edges) {
    std::vector<int> parent(n);
    std::iota(parent.begin(), parent.end(), 0);
    std::function<int(int)> find = [&](int x) { return parent[x] == x ? x : parent[x] = find(parent[x]); };
    auto sorted = edges;
    std::sort(sorted.begin(), sorted.end(), [](const auto& x, const auto& y) { return x[2] < y[2]; }); // 싼 선부터
    int total = 0;
    for (const auto& e : sorted) {
        int a = find(e[0]), b = find(e[1]);
        if (a == b) continue; // 고리가 생긴다
        parent[a] = b;
        total += e[2];
    }
    return total;
}

int main() {
    std::cout << cheapest(4, {{0, 1, 3}, {0, 2, 2}, {1, 2, 1}, {2, 3, 4}}) << "\n";
}
