    // 스택으로 이어진 사람을 따라가며 반대 팀에 넣는다
    for (int i = 0; i < n; i++) first[i] = -1;
    for (int i = 0; i < m; i++) {
        add_edge(2 * i, edges[i][0], edges[i][1]);
        add_edge(2 * i + 1, edges[i][1], edges[i][0]);
    }
    static int team[50000], stack[50000];
    int top = 0;
    for (int start = 0; start < n; start++) {
        if (team[start] != 0) continue;
        team[start] = 1;
        stack[top++] = start;
        while (top > 0) {
            int at = stack[--top];
            for (int e = first[at]; e != -1; e = following[e]) {
                int to = target[e];
                if (team[to] == team[at]) return false;
                if (team[to] != 0) continue;
                team[to] = -team[at];
                stack[top++] = to;
            }
        }
    }
    return true;
