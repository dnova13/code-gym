    // 한 걸음에 갈 수 있는 칸끼리 묶어서 나아간다
    std::vector<std::vector<bool>> seen(h, std::vector<bool>(w));
    seen[0][0] = true;
    std::vector<std::pair<int, int>> now{{0, 0}};
    for (int steps = 0; !now.empty(); steps++) {
        if (seen[h - 1][w - 1]) return steps;
        std::vector<std::pair<int, int>> after;
        for (auto [y, x] : now) {
            const std::pair<int, int> near[] = {{y, x + 1}, {y + 1, x}, {y, x - 1}, {y - 1, x}};
            for (auto [ny, nx] : near) {
                if (ny < 0 || ny >= h || nx < 0 || nx >= w || g[ny][nx] == 1 || seen[ny][nx]) continue;
                seen[ny][nx] = true;
                after.push_back({ny, nx});
            }
        }
        now = after;
    }
    return -1;
