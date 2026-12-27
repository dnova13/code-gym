#include <stdio.h>
#include <stdlib.h>

int count_swaps(int n, int *a) {
    // <solve> return -1;
    int swaps = 0;
    for (int end = n - 1; end > 0; end--) {
        for (int i = 0; i < ⟦end⟧; i++) {
            if (⟦a[i] > a[i + 1]⟧) {
                int temp = a[i];
                a[i] = ⟦a[i + 1]⟧;
                a[i + 1] = ⟦temp⟧;
                swaps++;
            }
        }
    }
    return swaps;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = calloc(n + 1, sizeof *a);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
    }
    printf("%d\n", count_swaps(n, a));
    free(a);
    return 0;
}
