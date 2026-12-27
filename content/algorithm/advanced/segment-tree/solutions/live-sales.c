#include <stdio.h>
#include <stdlib.h>

int live_sales(int n, int q, const int *a, int events[][3], int *out) {
    // <solve> return 0;
    static int tree[131072]; // 2 × 65536
    int size = 1, count = 0;
    while (size < n) size *= 2;
    for (int i = 0; i < n; i++) tree[⟦size + i⟧] = a[i];
    for (int i = size - 1; i >= 1; i--) tree[i] = ⟦tree[2 * i] + tree[2 * i + 1]⟧;
    for (int e = 0; e < q; e++) {
        int x = events[e][1], y = events[e][2];
        if (events[e][0] == 1) {
            int i = size + x;
            tree[i] = y;
            while (i > 1) { // 위로 올라가며 고친다
                i = ⟦i / 2⟧;
                tree[i] = tree[2 * i] + tree[2 * i + 1];
            }
        } else {
            int sum = 0;
            for (int l = size + x, r = ⟦size + y + 1⟧; l < r; l /= 2, r /= 2) {
                if (⟦l % 2 == 1⟧) sum += tree[l++];
                if (r % 2 == 1) sum += tree[⟦--r⟧];
            }
            out[count++] = sum;
        }
    }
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
    int (*events)[3] = calloc(q + 1, sizeof *events);
    for (int i = 0; i < q; i++) {
        for (int j = 0; j < 3; j++) {
            if (scanf("%d", &events[i][j]) != 1) return 1;
        }
    }
    int *out = calloc(q + 1, sizeof *out);
    int count = live_sales(n, q, a, events, out);
    for (int i = 0; i < count; i++) printf("%d\n", out[i]);
    free(a);
    free(events);
    free(out);
    return 0;
}
