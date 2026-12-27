#include <stdio.h>
#include <stdlib.h>

void range_sums(int n, int q, const int *a, int queries[][2], int *out) {
    // <solve> for (int i = 0; i < q; i++) out[i] = -1;
    int *sums = calloc(⟦n + 1⟧, sizeof *sums);
    for (int i = 0; i < n; i++) sums[i + 1] = ⟦sums[i] + a[i]⟧;
    for (int i = 0; i < q; i++) {
        int l = queries[i][0], r = queries[i][1];
        out[i] = ⟦sums[r] - sums[l - 1]⟧;
    }
    free(sums);
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int q;
    if (scanf("%d", &q) != 1) return 1;
    int *a = calloc(n + 1, sizeof *a);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
    }
    int (*queries)[2] = calloc(q + 1, sizeof *queries);
    for (int i = 0; i < q; i++) {
        for (int j = 0; j < 2; j++) {
            if (scanf("%d", &queries[i][j]) != 1) return 1;
        }
    }
    int *out = calloc(q + 1, sizeof *out);
    range_sums(n, q, a, queries, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    free(a);
    free(queries);
    free(out);
    return 0;
}
