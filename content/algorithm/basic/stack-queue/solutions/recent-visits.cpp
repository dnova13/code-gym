#include <iostream>
#include <queue>
#include <vector>

std::vector<int> recent_visits(int span, const std::vector<int>& times) {
    // <solve> return {};
    std::vector<int> counts;
    std::queue<int> recent;
    for (int t : times) {
        recent.push(t);
        while (recent.⟦front()⟧ < ⟦t - span⟧) recent.⟦pop()⟧;
        counts.push_back(static_cast<int>(recent.size()));
    }
    return counts;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int span;
    std::cin >> span;
    std::vector<int> times(n);
    for (auto& x : times) std::cin >> x;
    for (const auto& x : recent_visits(span, times)) std::cout << x << " ";
    std::cout << "\n";
}
