#include <algorithm>
#include <functional>
#include <iostream>
#include <string>
#include <vector>

int count_walks(const std::vector<std::string>& grid) {
    // <solve> return -1;
    std::vector<std::string> map = grid;
    int h = map.size(), w = map[0].size(), empty = 0;
    for (const auto& row : map) empty += std::count(row.begin(), row.end(), '.');
    std::function<int(int, int, int)> walk = [&](int y, int x, int left) { // left: 남은 칸 수
        if (y < 0 || y >= h || x < 0 || x >= w || map[y][x] != '.') return 0;
        if (⟦left == 1⟧) return 1; // 마지막 칸에 섰다
        map[y][x] = ⟦'#'⟧; // 밟은 칸을 막고
        int ways = walk(y + 1, x, left - 1) + walk(y - 1, x, left - 1) + walk(y, x + 1, left - 1) + walk(y, x - 1, left - 1);
        map[y][x] = ⟦'.'⟧; // 돌아가기 전에 되돌린다
        return ways;
    };
    return walk(0, 0, ⟦empty⟧);
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int h;
    std::cin >> h;
    int w;
    std::cin >> w;
    std::vector<std::string> grid(h);
    for (auto& x : grid) std::cin >> x;
    std::cout << count_walks(grid) << "\n";
}
