#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

int answer_all(int n, int q, const int *a, int queries[][3], int *out) {
    // <solve> return 0;
    int *tree = malloc(2 * n * sizeof *tree); // n번부터가 원래 값, i번은 2i와 2i+1 중 작은 값
    for (int i = 0; i < n; i++) tree[n + i] = a[i];
    for (int i = n - 1; i > 0; i--) tree[i] = tree[2 * i] < tree[2 * i + 1] ? tree[2 * i] : tree[2 * i + 1];
    int count = 0;
    for (int j = 0; j < q; j++) {
        int x = queries[j][1], y = queries[j][2];
        if (queries[j][0] == 1) {
            int i = ⟦n + x - 1⟧;
            tree[i] = y;
            while (⟦i > 1⟧) { // 위로 올라가며 다시 고른다
                i /= 2;
                tree[i] = tree[2 * i] < tree[2 * i + 1] ? tree[2 * i] : tree[2 * i + 1];
            }
            continue;
        }
        int best = ⟦INT_MAX⟧;
        for (int l = n + x - 1, r = n + y; l < r; l /= 2, r /= 2) { // l은 넣고 r은 뺀 구간
            if (⟦l % 2 == 1⟧) {
                if (tree[l] < best) best = tree[l];
                l++;
            }
            if (r % 2 == 1) {
                r--;
                if (tree[r] < best) best = tree[r];
            }
        }
        out[count++] = best;
    }
    free(tree);
    return count;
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
    int (*queries)[3] = calloc(q + 1, sizeof *queries);
    for (int i = 0; i < q; i++) {
        for (int j = 0; j < 3; j++) {
            if (scanf("%d", &queries[i][j]) != 1) return 1;
        }
    }
    int *out = calloc(q + 1, sizeof *out);
    int count = answer_all(n, q, a, queries, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(a);
    free(queries);
    free(out);
    return 0;
}
