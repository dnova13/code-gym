#include <iostream>
#include <string>
#include <vector>

// <solve> std::vector<std::string> snack_sets(int target, const std::vector<int>& prices) {
// <solve>     return {};
// <solve> }
void pick(const std::vector<int>& prices, std::size_t start, int left, const std::string& text, std::vector<std::string>& out) {
    if (left == 0) {
        out.push_back(text.substr(1)); // 맨 앞의 +를 뺀다
        return;
    }
    for (std::size_t i = start; i < prices.size(); i++) {
        if (⟦prices[i] > left⟧) break; // 뒤는 더 비싸다
        // 새 문자열을 넘기므로 되돌리지 않아도 된다
        pick(prices, ⟦i⟧, ⟦left - prices[i]⟧, ⟦text + "+" + std::to_string(prices[i])⟧, out);
    }
}

std::vector<std::string> snack_sets(int target, const std::vector<int>& prices) {
    std::vector<std::string> out;
    pick(prices, 0, target, "", out);
    return out;
}
// <end>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int target;
    std::cin >> target;
    std::vector<int> prices(n);
    for (auto& x : prices) std::cin >> x;
    for (const auto& x : snack_sets(target, prices)) std::cout << x << "\n";
}
