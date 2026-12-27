#include <iostream>
#include <vector>

int common_boss(int x, int y, const std::vector<std::vector<int>>& nodes) {
    // <solve> return -1;
    int now = ⟦1⟧;
    while (true) {
        const auto& node = nodes[now - 1];
        if (⟦x < node[0] && y < node[0]⟧) now = ⟦node[1]⟧; // 둘 다 왼쪽에 있다
        else if (⟦x > node[0] && y > node[0]⟧) now = node[2]; // 둘 다 오른쪽에 있다
        else return ⟦node[0]⟧; // 여기서 갈라진다
    }
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int x;
    std::cin >> x;
    int y;
    std::cin >> y;
    std::vector<std::vector<int>> nodes(n, std::vector<int>(3));
    for (auto& row : nodes) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << common_boss(x, y, nodes) << "\n";
}
