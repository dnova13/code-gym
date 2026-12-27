#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

int ascending(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int closest_pair(int n, int *a) {
    // <solve> return -1;
    ⟦qsort⟧(a, (size_t)n, sizeof *a, ascending);
    int l = 0, r = ⟦n - 1⟧, best = INT_MAX;
    while (l < r) {
        int sum = a[l] + a[r];
        if (abs(sum) < best) best = abs(sum);
        if (⟦sum > 0⟧) r--;
        else l++;
    }
    return best;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = calloc(n + 1, sizeof *a);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
    }
    printf("%d\n", closest_pair(n, a));
    free(a);
    return 0;
}
