#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

/* 이웃 목록: first[점]에서 시작해 following을 따라간다 */
static int first[50000], following[200000], target[200000];

void add_edge(int id, int from, int to) {
    target[id] = to;
    following[id] = first[from];
    first[from] = id;
}

bool can_split(int n, int m, int edges[][2]) {
    // <solve> return false;
    for (int i = 0; i < n; i++) first[i] = -1;
    for (int i = 0; i < m; i++) {
        add_edge(2 * i, edges[i][0], edges[i][1]);
        add_edge(2 * i + 1, edges[i][1], edges[i][0]);
    }
    int *team = calloc((size_t)n, sizeof *team); // 0: 아직, 1과 -1: 두 팀
    int *queue = malloc((size_t)n * sizeof *queue);
    bool ok = true;
    for (int start = 0; start < n; start++) {
        if (team[start] != 0) continue;
        int head = 0, tail = 0;
        team[start] = 1;
        queue[tail++] = start;
        while (head < tail) {
            int at = queue[head++];
            for (int e = first[at]; e != -1; e = following[e]) {
                int to = target[e];
                if (⟦team[to] == team[at]⟧) ok = false;
                if (team[to] == ⟦0⟧) {
                    team[to] = ⟦-team[at]⟧;
                    queue[tail++] = to;
                }
            }
        }
    }
    free(team);
    free(queue);
    return ⟦ok⟧;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int m;
    if (scanf("%d", &m) != 1) return 1;
    int (*edges)[2] = calloc(m + 1, sizeof *edges);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < 2; j++) {
            if (scanf("%d", &edges[i][j]) != 1) return 1;
        }
    }
    printf("%s\n", can_split(n, m, edges) ? "yes" : "no");
    free(edges);
    return 0;
}
