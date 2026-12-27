#include <climits>
#include <iostream>
#include <vector>

bool has_refund_loop(int n, const std::vector<std::vector<int>>& roads) {
    // <solve> return false;
    std::vector<int> dist(n, INT_MAX);
    dist[0] = 0;
    for (int round = 0; round < ⟦n⟧; round++) { // n-1번이면 정해져야 한다. 한 번 더 해 본다
        bool changed = false;
        for (const auto& road : roads) {
            int from = road[0], to = road[1], cost = road[2];
            if (⟦dist[from] != INT_MAX⟧ && ⟦dist[from] + cost < dist[to]⟧) {
                dist[to] = dist[from] + cost;
                changed = ⟦true⟧;
            }
        }
        if (!changed) return ⟦false⟧;
    }
    return true;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int m;
    std::cin >> m;
    std::vector<std::vector<int>> roads(m, std::vector<int>(3));
    for (auto& row : roads) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << (has_refund_loop(n, roads) ? "yes" : "no") << "\n";
}
