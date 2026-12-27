#include <stdio.h>
#include <stdlib.h>

int best_party(int n, const int *boss, const int *joy) {
    // <solve> return -1;
    int (*dp)[2] = calloc(n, sizeof *dp); // dp[i][1]: i가 올 때, dp[i][0]: i가 안 올 때 i 아래의 가장 큰 합
    for (int i = n - 1; i >= 0; i--) { // 부하가 늘 뒤에 있으니 부하부터 정해진다
        dp[i][1] += ⟦joy[i]⟧;
        int best = dp[i][0] > dp[i][1] ? dp[i][0] : dp[i][1];
        if (i == 0) {
            free(dp);
            return best;
        }
        int up = boss[i] - 1;
        dp[up][1] += ⟦dp[i][0]⟧; // 상사가 오면 나는 못 온다
        dp[up][0] += ⟦best⟧; // 상사가 안 오면 나는 마음대로
    }
    return 0;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *boss = calloc(n + 1, sizeof *boss);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &boss[i]) != 1) return 1;
    }
    int *joy = calloc(n + 1, sizeof *joy);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &joy[i]) != 1) return 1;
    }
    printf("%d\n", best_party(n, boss, joy));
    free(boss);
    free(joy);
    return 0;
}
