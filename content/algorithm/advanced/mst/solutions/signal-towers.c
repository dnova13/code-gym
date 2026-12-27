#include <limits.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

int connect_towers(int n, int spots[][2]) {
    // <solve> return -1;
    int cost[1000], total = 0; // 덩어리에서 그 탑까지의 가장 싼 선 하나
    bool joined[1000] = {false};
    for (int i = 0; i < n; i++) cost[i] = i == 0 ? ⟦0⟧ : INT_MAX;
    for (int round = 0; round < n; round++) {
        int at = -1;
        for (int i = 0; i < n; i++) if (⟦!joined[i]⟧ && (at == -1 || cost[i] < cost[at])) at = i;
        joined[at] = ⟦true⟧;
        total += ⟦cost[at]⟧;
        for (int i = 0; i < n; i++) {
            int line = abs(spots[at][0] - spots[i][0]) + abs(spots[at][1] - spots[i][1]);
            if (line < cost[i]) cost[i] = ⟦line⟧; // 합이 아니라 선 하나
        }
    }
    return total;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int (*spots)[2] = calloc(n + 1, sizeof *spots);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < 2; j++) {
            if (scanf("%d", &spots[i][j]) != 1) return 1;
        }
    }
    printf("%d\n", connect_towers(n, spots));
    free(spots);
    return 0;
}
