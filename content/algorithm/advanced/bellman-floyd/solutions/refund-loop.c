#include <limits.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

bool has_refund_loop(int n, int m, int roads[][3]) {
    // <solve> return false;
    int dist[300];
    for (int i = 0; i < n; i++) dist[i] = i == 0 ? 0 : INT_MAX;
    for (int round = 0; round < ⟦n⟧; round++) { // n-1번이면 정해져야 한다. 한 번 더 해 본다
        bool changed = false;
        for (int i = 0; i < m; i++) {
            int from = roads[i][0], to = roads[i][1], cost = roads[i][2];
            if (⟦dist[from] != INT_MAX⟧ && ⟦dist[from] + cost < dist[to]⟧) {
                dist[to] = dist[from] + cost;
                changed = ⟦true⟧;
            }
        }
        if (!changed) return ⟦false⟧;
    }
    return true;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int m;
    if (scanf("%d", &m) != 1) return 1;
    int (*roads)[3] = calloc(m + 1, sizeof *roads);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < 3; j++) {
            if (scanf("%d", &roads[i][j]) != 1) return 1;
        }
    }
    printf("%s\n", has_refund_loop(n, m, roads) ? "yes" : "no");
    free(roads);
    return 0;
}
