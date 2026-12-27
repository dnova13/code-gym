#include <stdio.h>
#include <stdlib.h>

int min_coins(int units, int amount, const int *unit) {
    // <solve> return -1;
    int best[10001];
    best[0] = ⟦0⟧;
    for (int x = 1; x <= amount; x++) {
        best[x] = ⟦amount + 1⟧; // 답이 될 수 없는 큰 수
        for (int i = 0; i < units; i++) {
            if (⟦unit[i] <= x⟧ && best[x - unit[i]] + 1 < best[x]) best[x] = ⟦best[x - unit[i]] + 1⟧;
        }
    }
    return best[amount] > amount ? -1 : best[amount];
    // <end>
}

int main(void) {
    int units;
    if (scanf("%d", &units) != 1) return 1;
    int amount;
    if (scanf("%d", &amount) != 1) return 1;
    int *unit = calloc(units + 1, sizeof *unit);
    for (int i = 0; i < units; i++) {
        if (scanf("%d", &unit[i]) != 1) return 1;
    }
    printf("%d\n", min_coins(units, amount, unit));
    free(unit);
    return 0;
}
