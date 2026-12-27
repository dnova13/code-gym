#include <climits>
#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>

std::vector<int> distances(int n, const std::vector<std::vector<int>>& roads) {
    std::vector<std::vector<std::pair<int, int>>> near(n);
    for (const auto& road : roads) near[road[0]].push_back({road[1], road[2]});
    std::vector<int> dist(n, INT_MAX);
    using Item = std::pair<int, int>; // (비용, 점). pair는 앞의 것부터 비교한다
    std::priority_queue<Item, std::vector<Item>, std::greater<>> queue; // greater: 작은 것부터
    dist[0] = 0;
    queue.push({0, 0});
    while (!queue.empty()) {
        auto [cost, at] = queue.top();
        queue.pop();
        if (cost > dist[at]) continue; // 낡은 것은 버린다
        for (auto [to, more] : near[at]) {
            if (cost + more >= dist[to]) continue;
            dist[to] = cost + more;
            queue.push({dist[to], to});
        }
    }
    return dist;
}

int main() {
    for (const auto& x : distances(4, {{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 5}})) std::cout << x << " ";
    std::cout << "\n";
}
