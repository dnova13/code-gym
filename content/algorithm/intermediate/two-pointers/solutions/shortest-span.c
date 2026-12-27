#include <stdio.h>
#include <stdlib.h>

int shortest_span(int n, int target, const int *a) {
    // <solve> return -1;
    int l = 0, sum = 0, best = n + 1;
    for (int r = 0; r < n; r++) {
        sum += ⟦a[r]⟧;
        while (⟦sum >= target⟧) {
            if (r - l + 1 < best) best = ⟦r - l + 1⟧;
            sum -= ⟦a[l++]⟧;
        }
    }
    return best > n ? 0 : best;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int target;
    if (scanf("%d", &target) != 1) return 1;
    int *a = calloc(n + 1, sizeof *a);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
    }
    printf("%d\n", shortest_span(n, target, a));
    free(a);
    return 0;
}
