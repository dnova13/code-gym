#include <algorithm>
#include <array>
#include <iostream>
#include <vector>

int best_xor(const std::vector<int>& a) {
    // <solve> return -1;
    std::vector<std::array<int, 2>> next(1); // next[노드][비트]: 아래 노드의 번호. 0은 없음
    int best = 0;
    for (int x : a) {
        int node = 0, value = 0;
        for (int bit = ⟦29⟧; bit >= 0; bit--) { // 넣기
            int mine = x >> bit & 1;
            if (next[node][mine] == 0) {
                next[node][mine] = static_cast<int>(⟦next.size()⟧);
                next.push_back({0, 0});
            }
            node = next[node][mine];
        }
        node = 0;
        for (int bit = 29; bit >= 0; bit--) { // 다른 비트 쪽으로 내려가기
            int mine = x >> bit & 1, other = next[node][⟦1 - mine⟧];
            if (other != 0) value |= ⟦1 << bit⟧;
            node = other != 0 ? other : ⟦next[node][mine]⟧;
        }
        best = std::max(best, value);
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
    std::cout << best_xor(a) << "\n";
}
