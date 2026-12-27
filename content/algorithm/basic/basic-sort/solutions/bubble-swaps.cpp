#include <algorithm>
#include <iostream>
#include <vector>

int count_swaps(std::vector<int>& a) {
    // <solve> return -1;
    int swaps = 0;
    for (int end = static_cast<int>(a.size()) - 1; end > 0; end--) {
        for (int i = 0; i < ⟦end⟧; i++) {
            if (⟦a[i] > a[i + 1]⟧) {
                ⟦std::swap⟧(a[i], a[i + 1]);
                swaps++;
            }
        }
    }
    return swaps;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    std::cout << count_swaps(a) << "\n";
}
