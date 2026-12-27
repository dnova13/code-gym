#include <climits>
#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>

std::vector<int> delivery_times(int n, const std::vector<std::vector<int>>& roads) {
    // <solve> return {};
    std::vector<std::vector<std::pair<int, int>>> near(n);
    for (const auto& road : roads) {
        near[road[0]].push_back({road[1], road[2]});
        near[road[1]].push_back({⟦road[0]⟧, road[2]});
    }
    std::vector<int> dist(n, INT_MAX);
    using Item = std::pair<int, int>; // (시간, 마을)
    std::priority_queue<Item, std::vector<Item>, ⟦std::greater<>⟧> queue; // 작은 것부터
    dist[0] = 0;
    queue.push({0, 0});
    while (!queue.empty()) {
        auto [time, at] = queue.⟦top()⟧;
        queue.pop();
        if (⟦time > dist[at]⟧) continue; // 낡은 것은 버린다
        for (auto [to, more] : near[at]) {
            if (⟦time + more < dist[to]⟧) {
                dist[to] = time + more;
                queue.push({⟦dist[to], to⟧});
            }
        }
    }
    for (int& d : dist) if (d == INT_MAX) d = -1;
    return dist;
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
    for (const auto& x : delivery_times(n, roads)) std::cout << x << " ";
    std::cout << "\n";
}
