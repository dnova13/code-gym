#include <iostream>
#include <utility>
#include <vector>

int count_islands(int h, int w, std::vector<std::vector<int>>& g) {
    // <solve> return -1;
    int count = 0;
    std::vector<std::pair<int, int>> stack;
    for (int sy = 0; sy < h; sy++) {
        for (int sx = 0; sx < w; sx++) {
            if (g[sy][sx] == 0) continue;
            ⟦count++⟧;
            g[sy][sx] = 0; // 들른 땅은 바다로 바꾼다
            stack.push_back({sy, sx});
            while (⟦!stack.empty()⟧) {
                auto [y, x] = stack.back();
                stack.⟦pop_back()⟧;
                const std::pair<int, int> near[] = {{y, x + 1}, {y + 1, x}, {y, x - 1}, {y - 1, x}};
                for (auto [ny, nx] : near) {
                    if (ny < 0 || ny >= h || nx < 0 || nx >= w || g[ny][nx] == 0) continue;
                    g[ny][nx] = ⟦0⟧;
                    stack.push_back({ny, nx});
                }
            }
        }
    }
    return count;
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
    std::cout << count_islands(h, w, g) << "\n";
}
