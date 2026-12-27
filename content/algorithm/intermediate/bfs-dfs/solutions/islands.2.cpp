    // BFS로 땅을 하나씩 넓혀 간다
    int count = 0;
    for (int sy = 0; sy < h; sy++) {
        for (int sx = 0; sx < w; sx++) {
            if (g[sy][sx] == 0) continue;
            count++;
            g[sy][sx] = 0;
            std::vector<std::pair<int, int>> queue{{sy, sx}};
            for (std::size_t i = 0; i < queue.size(); i++) {
                auto [y, x] = queue[i];
                const std::pair<int, int> near[] = {{y, x + 1}, {y + 1, x}, {y, x - 1}, {y - 1, x}};
                for (auto [ny, nx] : near) {
                    if (ny < 0 || ny >= h || nx < 0 || nx >= w || g[ny][nx] == 0) continue;
                    g[ny][nx] = 0;
                    queue.push_back({ny, nx});
                }
            }
        }
    }
    return count;
