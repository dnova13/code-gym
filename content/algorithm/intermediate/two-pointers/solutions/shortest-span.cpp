#include <algorithm>
#include <iostream>
#include <vector>

int shortest_span(int target, const std::vector<int>& a) {
    // <solve> return -1;
    int n = static_cast<int>(a.size());
    int l = 0, sum = 0, best = n + 1;
    for (int r = 0; r < n; r++) {
        sum += ⟦a[r]⟧;
        while (⟦sum >= target⟧) {
            best = std::min(best, ⟦r - l + 1⟧);
            sum -= ⟦a[l++]⟧;
        }
    }
    return best > n ? 0 : best;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int target;
    std::cin >> target;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    std::cout << shortest_span(target, a) << "\n";
}
