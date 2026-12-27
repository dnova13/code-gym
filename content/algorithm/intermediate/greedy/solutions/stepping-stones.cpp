#include <algorithm>
#include <iostream>
#include <vector>

int min_jumps(const std::vector<int>& reach) {
    // <solve> return -1;
    int n = static_cast<int>(reach.size());
    int count = 0;
    int end = 0, far = 0; // 지금 횟수로 갈 수 있는 끝, 한 번 더 뛰면 갈 수 있는 끝
    for (int i = 0; i < ⟦n - 1⟧; i++) {
        far = std::max(far, ⟦i + reach[i]⟧);
        if (i == ⟦end⟧) {
            if (⟦far == i⟧) return -1; // 더 나아가지 못한다
            count++;
            end = ⟦far⟧;
        }
    }
    return count;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> reach(n);
    for (auto& x : reach) std::cin >> x;
    std::cout << min_jumps(reach) << "\n";
}
