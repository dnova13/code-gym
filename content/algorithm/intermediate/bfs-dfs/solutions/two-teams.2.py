    # 유니온 파인드: i + n은 "i의 반대 팀"이다
    parent = list(range(2 * n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for a, b in edges:
        if find(a) == find(b):
            return False
        parent[find(a)] = find(b + n)
        parent[find(b)] = find(a + n)
    return True
