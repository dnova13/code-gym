#include <iostream>
#include <vector>

std::vector<int> spiral(int h, int w, const std::vector<std::vector<int>>& g) {
    // <solve> return {};
    std::vector<int> out;
    int top = 0, bottom = h - 1, left = 0, right = w - 1;
    while (⟦top <= bottom && left <= right⟧) {
        for (int x = left; x <= right; x++) out.push_back(g[top][x]);
        ⟦top++⟧;
        for (int y = top; y <= bottom; y++) out.push_back(g[y][⟦right⟧]);
        right--;
        for (int x = right; ⟦top <= bottom⟧ && x >= left; x--) out.push_back(g[bottom][x]);
        bottom--;
        for (int y = bottom; left <= right && y >= ⟦top⟧; y--) out.push_back(g[y][left]);
        left++;
    }
    return out;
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
    for (const auto& x : spiral(h, w, g)) std::cout << x << " ";
    std::cout << "\n";
}
