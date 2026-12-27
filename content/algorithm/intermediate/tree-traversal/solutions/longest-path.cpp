#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int longest_path(const std::vector<std::vector<int>>& tree) {
    // <solve> return -1;
    int best = 0;
    std::function<int(int)> height = [&](int node) { // 아래로 가장 긴 길의 노드 수
        if (node == -1) return ⟦0⟧;
        int left = height(tree[node][0]);
        int right = height(tree[node][1]);
        best = std::max(best, ⟦left + right⟧);
        return ⟦1 + std::max(left, right)⟧;
    };
    height(0);
    return ⟦best⟧;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<std::vector<int>> tree(n, std::vector<int>(2));
    for (auto& row : tree) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << longest_path(tree) << "\n";
}
