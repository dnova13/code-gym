#include <stdio.h>
#include <stdlib.h>

int best_trade(int n, const int *prices) {
    // <solve> return -1;
    int cheapest = prices[0], best = ⟦0⟧;
    for (int i = 1; i < n; i++) {
        if (⟦prices[i] < cheapest⟧) cheapest = prices[i];
        if (prices[i] - cheapest > best) best = ⟦prices[i] - cheapest⟧;
    }
    return best;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *prices = calloc(n + 1, sizeof *prices);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &prices[i]) != 1) return 1;
    }
    printf("%d\n", best_trade(n, prices));
    free(prices);
    return 0;
}
