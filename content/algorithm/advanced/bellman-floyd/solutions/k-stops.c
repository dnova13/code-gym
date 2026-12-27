#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int cheapest_flight(int n, int m, int k, int flights[][3]) {
    // <solve> return -1;
    int *dist = malloc((n + 1) * sizeof *dist), *before = malloc((n + 1) * sizeof *before);
    for (int i = 0; i <= n; i++) dist[i] = INT_MAX;
    dist[1] = 0;
    for (int round = 0; round <= ⟦k⟧; round++) { // 갈아타기 k번이면 비행기는 k+1번
        memcpy(before, ⟦dist⟧, (n + 1) * sizeof *dist); // 지난 바퀴의 값을 따로 둔다
        for (int i = 0; i < m; i++) {
            int from = flights[i][0], to = flights[i][1], cost = flights[i][2];
            if (before[from] != INT_MAX && ⟦before[from] + cost⟧ < dist[to]) dist[to] = before[from] + cost;
        }
    }
    int answer = dist[n] == INT_MAX ? -1 : dist[n];
    free(dist);
    free(before);
    return answer;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int m;
    if (scanf("%d", &m) != 1) return 1;
    int k;
    if (scanf("%d", &k) != 1) return 1;
    int (*flights)[3] = calloc(m + 1, sizeof *flights);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < 3; j++) {
            if (scanf("%d", &flights[i][j]) != 1) return 1;
        }
    }
    printf("%d\n", cheapest_flight(n, m, k, flights));
    free(flights);
    return 0;
}
