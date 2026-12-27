#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

int distances(int n, int m, int roads[][3], int *out) {
    for (int i = 0; i < n; i++) out[i] = i == 0 ? 0 : INT_MAX;
    for (int round = 1; round < n; round++) { // 모든 길을 n-1번 되풀이해 본다
        for (int i = 0; i < m; i++) {
            int from = roads[i][0], to = roads[i][1], cost = roads[i][2];
            if (out[from] != INT_MAX && out[from] + cost < out[to]) out[to] = out[from] + cost;
        }
    }
    return n;
}

int main(void) {
    int n = 4;
    int m = 4;
    int roads[][3] = {{2, 3, 1}, {1, 2, -2}, {0, 1, 4}, {0, 2, 3}};
    int *out = calloc(n + 1, sizeof *out);
    int count = distances(n, m, roads, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
