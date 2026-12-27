#include <algorithm>
#include <iostream>
#include <vector>

std::vector<int> lonely_pair(const std::vector<int>& a) {
    // <solve> return {};
    int mixed = 0;
    for (int x : a) mixed ⟦^=⟧ x; // 두 번호의 XOR만 남는다
    int bit = ⟦mixed & -mixed⟧; // 두 번호가 다른 비트 하나
    int first = 0;
    for (int x : a) if (⟦x & bit⟧) first ^= x;
    int second = ⟦mixed ^ first⟧;
    return {std::min(first, second), std::max(first, second)};
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    for (const auto& x : lonely_pair(a)) std::cout << x << " ";
    std::cout << "\n";
}
