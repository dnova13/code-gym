#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

int shortest_tour(int n, int dist[][n]) {
    // <solve> return -1;
    int full = 1 << n, best = INT_MAX;
    int (*dp)[16] = malloc(full * sizeof *dp); // dp[들른 곳들][지금 있는 곳]: 가장 짧은 거리
    for (int seen = 0; seen < full; seen++) {
        for (int i = 0; i < n; i++) dp[seen][i] = INT_MAX;
    }
    dp[⟦1⟧][0] = 0; // 0번 집에만 들렀다
    for (int seen = 1; seen < full; seen++) {
        for (int now = 0; now < n; now++) {
            if (dp[seen][now] == INT_MAX) continue;
            if (⟦seen == full - 1⟧ && dp[seen][now] < best) best = dp[seen][now];
            for (int to = 0; to < n; to++) {
                if (⟦seen >> to & 1⟧) continue; // 이미 들렀다
                int next = ⟦seen | 1 << to⟧, d = dp[seen][now] + dist[now][to];
                if (d < dp[next][to]) dp[next][to] = d;
            }
        }
    }
    free(dp);
    return best;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int (*dist)[n] = calloc(n + 1, sizeof *dist);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (scanf("%d", &dist[i][j]) != 1) return 1;
        }
    }
    printf("%d\n", shortest_tour(n, dist));
    free(dist);
    return 0;
}
