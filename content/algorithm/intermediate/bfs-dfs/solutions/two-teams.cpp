#include <iostream>
#include <queue>
#include <vector>

bool can_split(int n, const std::vector<std::vector<int>>& edges) {
    // <solve> return false;
    std::vector<std::vector<int>> near(n);
    for (const auto& e : edges) {
        near[e[0]].push_back(e[1]);
        near[e[1]].push_back(e[0]);
    }
    std::vector<int> team(n); // 0: 아직, 1과 -1: 두 팀
    for (int start = 0; start < n; start++) {
        if (team[start] != 0) continue;
        team[start] = 1;
        std::queue<int> queue;
        queue.push(start);
        while (!queue.empty()) {
            int at = queue.front();
            queue.pop();
            for (int to : near[at]) {
                if (⟦team[to] == team[at]⟧) return false;
                if (team[to] == ⟦0⟧) {
                    team[to] = ⟦-team[at]⟧;
                    queue.push(to);
                }
            }
        }
    }
    return ⟦true⟧;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int m;
    std::cin >> m;
    std::vector<std::vector<int>> edges(m, std::vector<int>(2));
    for (auto& row : edges) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << (can_split(n, edges) ? "yes" : "no") << "\n";
}
