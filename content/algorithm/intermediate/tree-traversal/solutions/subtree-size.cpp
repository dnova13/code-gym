#include <iostream>
#include <vector>

std::vector<int> team_sizes(const std::vector<int>& boss) {
    // <solve> return {};
    std::vector<int> size(boss.size());
    for (int i = ⟦static_cast<int>(boss.size()) - 1⟧; i ⟦>= 1⟧; i--) { // 부하가 늘 뒤에 있으니 부하가 먼저 끝난다
        size[⟦boss[i] - 1⟧] += ⟦size[i] + 1⟧; // 내 부하들과 나
    }
    return size;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> boss(n);
    for (auto& x : boss) std::cin >> x;
    for (int x : team_sizes(boss)) std::cout << x << " ";
    std::cout << "\n";
}
