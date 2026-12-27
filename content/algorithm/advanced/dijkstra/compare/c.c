#include <limits.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

int distances(int n, int m, int roads[][3], int *out) {
    bool done[16] = {false};
    for (int i = 0; i < n; i++) out[i] = i == 0 ? 0 : INT_MAX;
    for (int round = 0; round < n; round++) { // 힙이 없으므로 가장 가까운 것을 훑어 찾는다. 점이 적으면 이걸로 충분하다
        int at = -1;
        for (int i = 0; i < n; i++) if (!done[i] && (at == -1 || out[i] < out[at])) at = i;
        if (out[at] == INT_MAX) break; // 나머지는 갈 수 없다
        done[at] = true;
        for (int i = 0; i < m; i++) {
            int to = roads[i][1], cost = out[at] + roads[i][2];
            if (roads[i][0] == at && cost < out[to]) out[to] = cost;
        }
    }
    return n;
}

int main(void) {
    int n = 4;
    int m = 4;
    int roads[][3] = {{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 5}};
    int *out = calloc(n + 1, sizeof *out);
    int count = distances(n, m, roads, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
