#include <climits>
#include <iostream>
#include <vector>

bool is_search_tree(const std::vector<std::vector<int>>& nodes) {
    // <solve> return false;
    std::vector<int> stack;
    long long before = LLONG_MIN; // 바로 앞에 본 값
    int now = 1;
    while (now != 0 || !stack.empty()) {
        while (now != 0) { // 왼쪽 끝까지 내려가며 쌓는다
            stack.push_back(now);
            now = ⟦nodes[now - 1][1]⟧;
        }
        now = stack.back();
        stack.pop_back();
        int value = nodes[now - 1][0];
        if (⟦value <= before⟧) return false; // 왼쪽 → 나 → 오른쪽 순서로 늘 커져야 한다
        before = ⟦value⟧;
        now = ⟦nodes[now - 1][2]⟧;
    }
    return true;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<std::vector<int>> nodes(n, std::vector<int>(3));
    for (auto& row : nodes) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << (is_search_tree(nodes) ? "yes" : "no") << "\n";
}
