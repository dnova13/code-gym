#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

void meeting_town(int n, int m, int roads[][3], int *out) {
    // <solve> for (int i = 0; i < 2; i++) out[i] = -1;
    static int d[120][120];
    for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) d[i][j] = i == j ? ⟦0⟧ : 1000000; // 답보다 큰 수
    for (int i = 0; i < m; i++) {
        int a = roads[i][0], b = roads[i][1], time = roads[i][2];
        if (⟦time < d[a][b]⟧) d[a][b] = d[b][a] = time;
    }
    for (int ⟦k⟧ = 0; k < n; k++) { // 거쳐 가는 마을이 맨 바깥
        for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) {
            if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = ⟦d[i][k] + d[k][j]⟧;
        }
    }
    out[1] = INT_MAX;
    for (int i = 0; i < n; i++) {
        int worst = 0;
        for (int j = 0; j < n; j++) if (⟦d[i][j] > worst⟧) worst = d[i][j];
        if (⟦worst < out[1]⟧) {
            out[0] = i;
            out[1] = worst;
        }
    }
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
    int *out = calloc(2 + 1, sizeof *out);
    meeting_town(n, m, roads, out);
    for (int i = 0; i < 2; i++) printf("%d ", out[i]);
    printf("\n");
    free(roads);
    free(out);
    return 0;
}
