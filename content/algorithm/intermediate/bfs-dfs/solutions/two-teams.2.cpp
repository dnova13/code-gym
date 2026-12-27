    // 유니온 파인드: i + n은 "i의 반대 팀"이다
    std::vector<int> parent(2 * n);
    for (int i = 0; i < 2 * n; i++) parent[i] = i;
    auto find = [&](int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    for (const auto& e : edges) {
        int a = e[0], b = e[1];
        if (find(a) == find(b)) return false;
        parent[find(a)] = find(b + n);
        parent[find(b)] = find(a + n);
    }
    return true;
