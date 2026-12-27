#include <algorithm>
#include <iostream>
#include <vector>

int longest_growth(const std::vector<int>& a) {
    // <solve> return -1;
    std::vector<int> tail; // tail[k]: 길이 k+1로 고른 것들의 끝값 중 가장 작은 값
    for (int x : a) {
        auto it = std::⟦lower_bound⟧(tail.begin(), tail.end(), ⟦x⟧); // x 이상인 첫 자리
        if (it == ⟦tail.end()⟧) tail.push_back(x); // 하나 더 길어졌다
        else ⟦*it = x⟧; // 끝값을 더 작게 바꾼다
    }
    return tail.size();
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    std::cout << longest_growth(a) << "\n";
}
