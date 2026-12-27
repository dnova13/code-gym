#include <functional>
#include <iostream>
#include <vector>

std::vector<int> inorder(const std::vector<std::vector<int>>& tree) {
    std::vector<int> out;
    std::function<void(int)> visit = [&](int node) {
        if (node == -1) return;
        visit(tree[node][0]);
        out.push_back(node); // 이 줄이 맨 위면 전위, 맨 아래면 후위
        visit(tree[node][1]);
    };
    visit(0);
    return out;
}

int main() {
    for (const auto& x : inorder({{1, 2}, {3, 4}, {-1, -1}, {-1, -1}, {-1, -1}})) std::cout << x << " ";
    std::cout << "\n";
}
