#include <functional>
#include <iostream>
#include <queue>
#include <vector>

std::vector<int> smallest_order(int n, const std::vector<std::vector<int>>& rules) {
    // <solve> return {};
    std::vector<std::vector<int>> waiting(n);
    std::vector<int> left(n);
    for (const auto& rule : rules) {
        waiting[rule[0]].push_back(rule[1]);
        ⟦left[rule[1]]++⟧;
    }
    std::priority_queue<int, std::vector<int>, ⟦std::greater<>⟧> ready; // 항상 가장 작은 번호가 나온다
    for (int i = 0; i < n; i++) if (left[i] == 0) ready.push(i);
    std::vector<int> order;
    while (!ready.empty()) {
        int at = ⟦ready.top()⟧;
        ready.pop();
        order.push_back(at);
        for (int b : waiting[at]) if (⟦--left[b] == 0⟧) ready.push(b);
    }
    if (static_cast<int>(order.size()) ⟦< n⟧) return {-1};
    return order;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int m;
    std::cin >> m;
    std::vector<std::vector<int>> rules(m, std::vector<int>(2));
    for (auto& row : rules) {
        for (int& x : row) std::cin >> x;
    }
    for (const auto& x : smallest_order(n, rules)) std::cout << x << " ";
    std::cout << "\n";
}
