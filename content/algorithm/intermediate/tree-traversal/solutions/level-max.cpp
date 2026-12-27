#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>

std::vector<int> level_max(const std::vector<std::vector<int>>& tree) {
    // <solve> return {};
    std::vector<int> best;
    std::queue<int> queue;
    queue.push(⟦0⟧);
    while (!queue.empty()) {
        int top = 0;
        for (std::size_t left = ⟦queue.size()⟧; left > 0; left--) { // 한 층만큼만 꺼낸다
            const auto& node = tree[queue.⟦front()⟧];
            queue.pop();
            top = std::max(top, node[0]);
            if (node[1] != -1) queue.⟦push(node[1])⟧;
            if (node[2] != -1) queue.push(node[2]);
        }
        best.push_back(⟦top⟧);
    }
    return best;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<std::vector<int>> tree(n, std::vector<int>(3));
    for (auto& row : tree) {
        for (int& x : row) std::cin >> x;
    }
    for (const auto& x : level_max(tree)) std::cout << x << " ";
    std::cout << "\n";
}
