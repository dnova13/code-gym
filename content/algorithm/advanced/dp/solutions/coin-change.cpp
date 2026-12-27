#include <algorithm>
#include <iostream>
#include <vector>

int min_coins(int amount, const std::vector<int>& unit) {
    // <solve> return -1;
    std::vector<int> best(amount + 1, ⟦amount + 1⟧); // 답이 될 수 없는 큰 수
    best[0] = ⟦0⟧;
    for (int x = 1; x <= amount; x++) {
        for (int c : unit) {
            if (⟦c <= x⟧) best[x] = std::min(best[x], ⟦best[x - c] + 1⟧);
        }
    }
    return best[amount] > amount ? -1 : best[amount];
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int units;
    std::cin >> units;
    int amount;
    std::cin >> amount;
    std::vector<int> unit(units);
    for (auto& x : unit) std::cin >> x;
    std::cout << min_coins(amount, unit) << "\n";
}
