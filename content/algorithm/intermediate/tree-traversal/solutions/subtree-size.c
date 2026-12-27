#include <stdio.h>
#include <stdlib.h>

int team_sizes(int n, const int *boss, int *out) {
    // <solve> return 0;
    for (int i = 0; i < n; i++) out[i] = 0;
    for (int i = ⟦n - 1⟧; i ⟦>= 1⟧; i--) { // 부하가 늘 뒤에 있으니 뒤에서부터 보면 부하가 먼저 끝난다
        out[⟦boss[i] - 1⟧] += ⟦out[i] + 1⟧; // 내 부하들과 나
    }
    return n;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *boss = calloc(n + 1, sizeof *boss);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &boss[i]) != 1) return 1;
    }
    int *out = calloc(n + 1, sizeof *out);
    int count = team_sizes(n, boss, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(boss);
    free(out);
    return 0;
}
