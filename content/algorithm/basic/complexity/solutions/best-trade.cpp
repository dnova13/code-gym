#include <algorithm>
#include <iostream>
#include <vector>

int best_trade(const std::vector<int>& prices) {
    // <solve> return -1;
    int cheapest = prices[0], best = ⟦0⟧;
    for (int price : prices) {
        cheapest = ⟦std::min(cheapest, price)⟧;
        best = std::max(best, ⟦price - cheapest⟧);
    }
    return best;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> prices(n);
    for (auto& x : prices) std::cin >> x;
    std::cout << best_trade(prices) << "\n";
}
