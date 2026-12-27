#include <algorithm>
#include <iostream>
#include <vector>

int happy_kids(std::vector<int> want, std::vector<int> size) {
    // <solve> return -1;
    std::sort(want.begin(), want.end());
    std::sort(⟦size.begin(), size.end()⟧);
    size_t kid = 0;
    for (int cookie : size) { // 작은 과자부터
        if (⟦kid < want.size()⟧ && ⟦cookie >= want[kid]⟧) ⟦kid++⟧; // 모자라면 이 과자는 버린다
    }
    return static_cast<int>(kid);
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int m;
    std::cin >> m;
    std::vector<int> want(n);
    for (auto& x : want) std::cin >> x;
    std::vector<int> size(m);
    for (auto& x : size) std::cin >> x;
    std::cout << happy_kids(want, size) << "\n";
}
