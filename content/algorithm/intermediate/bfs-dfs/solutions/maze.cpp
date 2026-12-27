#include <iostream>
#include <queue>
#include <utility>
#include <vector>

int escape(int h, int w, const std::vector<std::vector<int>>& g) {
    // <solve> return -1;
    std::vector<int> dist(h * w, ⟦-1⟧);
    std::queue<int> queue;
    dist[0] = 0;
    queue.push(0);
    const std::pair<int, int> ways[] = {{0, 1}, {1, 0}, {0, -1}, {-1, 0}};
    while (!queue.empty()) {
        int at = queue.⟦front()⟧;
        queue.pop();
        for (auto [dy, dx] : ways) {
            int y = at / w + dy, x = at % w + dx;
            if (y < 0 || y >= h || x < 0 || x >= w || ⟦g[y][x] == 1⟧) continue;
            int to = y * w + x;
            if (dist[to] != -1) continue;
            dist[to] = ⟦dist[at] + 1⟧;
            queue.⟦push(to)⟧;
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
    std::cout << escape(h, w, g) << "\n";
}
