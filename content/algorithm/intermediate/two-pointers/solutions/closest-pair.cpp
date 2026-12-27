#include <algorithm>
#include <climits>
#include <iostream>
#include <vector>

int closest_pair(std::vector<int>& a) {
    // <solve> return -1;
    ⟦std::sort⟧(a.begin(), a.end());
    int l = 0, r = ⟦static_cast<int>(a.size()) - 1⟧, best = INT_MAX;
    while (l < r) {
        int sum = a[l] + a[r];
        best = std::min(best, std::abs(sum));
        if (⟦sum > 0⟧) r--;
        else l++;
    }
    return best;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    std::cout << closest_pair(a) << "\n";
}
