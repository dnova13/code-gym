#include <bit>
#include <iostream>
#include <vector>

int smallest_team(int s, const std::vector<int>& people) {
    // <solve> return -1;
    int n = static_cast<int>(people.size());
    int all = ⟦(1 << s) - 1⟧, best = -1;
    for (int team = 0; team < ⟦1 << n⟧; team++) {
        int skills = 0;
        for (int i = 0; i < n; i++) {
            if (⟦team >> i & 1⟧) skills ⟦|=⟧ people[i];
        }
        int size = ⟦std::popcount⟧(static_cast<unsigned>(team));
        if (skills == all && (best == -1 || size < best)) best = size;
    }
    return best;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int s;
    std::cin >> s;
    std::vector<int> people(n);
    for (auto& x : people) std::cin >> x;
    std::cout << smallest_team(s, people) << "\n";
}
