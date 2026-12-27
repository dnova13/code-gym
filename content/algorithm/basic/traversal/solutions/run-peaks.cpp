#include <iostream>
#include <vector>

int count_peaks(const std::vector<int>& a) {
    // <solve> return -1;
    int count = 0;
    for (size_t i = ⟦1⟧; ⟦i + 1 < a.size()⟧; i++) { // size() - 1은 비어 있을 때 아주 큰 수가 된다
        if (⟦a[i - 1] < a[i] && a[i] > a[i + 1]⟧) count++;
    }
    return count;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    std::cout << count_peaks(a) << "\n";
}
