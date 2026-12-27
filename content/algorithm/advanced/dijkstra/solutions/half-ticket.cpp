#include <algorithm>
#include <climits>
#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>

int cheapest_trip(int n, const std::vector<std::vector<int>>& roads) {
    // <solve> return -1;
    using Spot = std::pair<int, int>; // {거리, 자리}. 자리 번호 = 도시 * 2 + 할인권을 썼나(0, 1)
    std::vector<std::vector<Spot>> graph(n);
    for (const auto& r : roads) {
        graph[r[0] - 1].push_back({r[1] - 1, r[2]});
        graph[r[1] - 1].push_back({r[0] - 1, r[2]});
    }
    std::vector<int> dist(2 * n, INT_MAX);
    std::priority_queue<Spot, std::vector<Spot>, std::⟦greater⟧<>> heap;
    auto reach = [&](int spot, int d) {
        if (d >= dist[spot]) return;
        dist[spot] = d;
        heap.push({d, spot});
    };
    reach(0, 0);
    while (!heap.empty()) {
        auto [d, now] = heap.top();
        heap.pop();
        if (d > dist[now]) continue; // 더 짧은 길로 이미 다녀갔다
        int used = now % 2;
        for (auto [to, cost] : graph[now / 2]) {
            reach(⟦to * 2 + used⟧, d + cost); // 할인권을 쓰지 않고 간다
            if (⟦used == 0⟧) reach(⟦to * 2 + 1⟧, d + ⟦cost / 2⟧); // 여기서 쓴다
        }
    }
    int best = std::min(dist[2 * n - 2], dist[2 * n - 1]);
    return best == INT_MAX ? -1 : best;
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
    std::cout << cheapest_trip(n, roads) << "\n";
}
