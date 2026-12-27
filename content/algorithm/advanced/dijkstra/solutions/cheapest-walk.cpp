#include <climits>
#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>

int cheapest_walk(int h, int w, const std::vector<std::vector<int>>& g) {
    // <solve> return -1;
    std::vector<int> dist(h * w, INT_MAX);
    using Item = std::pair<int, int>; // (비용, 칸)
    std::priority_queue<Item, std::vector<Item>, std::greater<>> queue;
    dist[0] = ⟦g[0][0]⟧;
    queue.push({dist[0], 0});
    const std::pair<int, int> ways[] = {{0, 1}, {1, 0}, {0, -1}, {-1, 0}};
    while (!queue.empty()) {
        auto [cost, at] = queue.top();
        queue.pop();
        if (⟦cost > dist[at]⟧) continue;
        for (auto [dy, dx] : ways) {
            int y = at / w + dy, x = at % w + dx;
            if (y < 0 || y >= h || x < 0 || x >= w) continue;
            int to = ⟦y * w + x⟧, next = ⟦cost + g[y][x]⟧;
            if (next < dist[to]) {
                dist[to] = next;
                queue.push({⟦next, to⟧});
            }
        }
    }
    return dist.back();
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int h;
    std::cin >> h;
    int w;
    std::cin >> w;
    std::vector<std::vector<int>> g(h, std::vector<int>(w));
    for (auto& row : g) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << cheapest_walk(h, w, g) << "\n";
}
