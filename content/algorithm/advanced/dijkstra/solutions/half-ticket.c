#include <limits.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

int cheapest_trip(int n, int m, int roads[][3]) {
    // <solve> return -1;
    /* 자리 번호 = 도시 * 2 + 할인권을 썼나(0, 1) */
    int (*price)[1001] = calloc(1001, sizeof *price); // price[a][b]: 바로 가는 값. 0은 길 없음
    for (int i = 0; i < m; i++) {
        int a = roads[i][0] - 1, b = roads[i][1] - 1, cost = roads[i][2];
        if (price[a][b] == 0 || cost < price[a][b]) price[a][b] = price[b][a] = cost;
    }
    int *dist = malloc(2 * n * sizeof *dist);
    bool *done = calloc(2 * n, sizeof *done);
    for (int i = 0; i < 2 * n; i++) dist[i] = INT_MAX;
    dist[0] = 0;
    while (true) {
        int now = -1; // 아직 안 정한 자리 중 가장 가까운 곳
        for (int i = 0; i < 2 * n; i++) {
            if (!done[i] && dist[i] != INT_MAX && (now < 0 || dist[i] < dist[now])) now = i;
        }
        if (now < 0) break;
        done[now] = true;
        int city = now / 2, used = now % 2;
        for (int to = 0; to < n; to++) {
            int cost = price[city][to];
            if (cost == 0) continue;
            int keep = ⟦to * 2 + used⟧; // 할인권을 쓰지 않고 간다
            if (dist[now] + cost < dist[keep]) dist[keep] = dist[now] + cost;
            if (⟦used == 0⟧ && dist[now] + ⟦cost / 2⟧ < dist[⟦to * 2 + 1⟧]) { // 여기서 쓴다
                dist[to * 2 + 1] = dist[now] + cost / 2;
            }
        }
    }
    int full = dist[n * 2 - 2], half = dist[n * 2 - 1];
    int best = full < half ? full : half;
    free(price);
    free(dist);
    free(done);
    return best == INT_MAX ? -1 : best;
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
    printf("%d\n", cheapest_trip(n, m, roads));
    free(roads);
    return 0;
}
