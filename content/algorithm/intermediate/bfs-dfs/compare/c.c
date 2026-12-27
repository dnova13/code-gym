#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

int visit_order(int n, int m, int edges[][2], int *out) {
    bool link[16][16] = {{false}}; // 점이 적으면 표가 가장 간단하다
    bool seen[16] = {false};
    for (int i = 0; i < m; i++) {
        int a = edges[i][0], b = edges[i][1];
        link[a][b] = link[b][a] = true;
    }
    int tail = 0;
    out[tail++] = 0; // out을 큐로도 쓴다
    seen[0] = true;
    for (int head = 0; head < tail; head++) {
        for (int to = 0; to < n; to++) {
            if (!link[out[head]][to] || seen[to]) continue;
            seen[to] = true; // 넣을 때 표시한다
            out[tail++] = to;
        }
    }
    return tail;
}

int main(void) {
    int n = 5;
    int m = 4;
    int edges[][2] = {{0, 1}, {0, 2}, {1, 3}, {2, 4}};
    int *out = calloc(n + 1, sizeof *out);
    int count = visit_order(n, m, edges, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
