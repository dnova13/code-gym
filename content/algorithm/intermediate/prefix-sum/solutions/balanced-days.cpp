#include <algorithm>
#include <iostream>
#include <unordered_map>
#include <vector>

int longest_balanced(const std::vector<int>& days) {
    // <solve> return -1;
    std::unordered_map<int, int> first{{⟦0, 0⟧}}; // 합이 처음 나온 자리
    int sum = 0, best = 0;
    for (int i = 0; i < static_cast<int>(days.size()); i++) {
        sum += days[i] == 1 ? 1 : ⟦-1⟧;
        auto [it, added] = first.⟦try_emplace⟧(sum, i + 1);
        best = std::max(best, ⟦i + 1 - it->second⟧);
    }
    return best;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> days(n);
    for (auto& x : days) std::cin >> x;
    std::cout << longest_balanced(days) << "\n";
}
