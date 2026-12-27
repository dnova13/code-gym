#include <stdio.h>
#include <stdlib.h>

int take_seats(int n, int q, const int *ks, int *out) {
    // <solve> return 0;
    static int empty[131072]; // 칸마다 그 아래의 빈자리 수. 2 × 65536
    int size = 1;
    while (size < n) size *= 2;
    for (int i = 0; i < n; i++) empty[size + i] = 1;
    for (int i = size - 1; i >= 1; i--) empty[i] = ⟦empty[2 * i] + empty[2 * i + 1]⟧;
    for (int i = 0; i < q; i++) {
        int at = 1, k = ks[i];
        ⟦empty[at]--⟧;
        while (⟦at < size⟧) {
            at *= 2; // 왼쪽 아래로
            if (⟦empty[at] < k⟧) {
                k -= ⟦empty[at]⟧;
                at++; // 오른쪽으로
            }
            empty[at]--;
        }
        out[i] = ⟦at - size + 1⟧;
    }
    return q;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int q;
    if (scanf("%d", &q) != 1) return 1;
    int *ks = calloc(q + 1, sizeof *ks);
    for (int i = 0; i < q; i++) {
        if (scanf("%d", &ks[i]) != 1) return 1;
    }
    int *out = calloc(q + 1, sizeof *out);
    int count = take_seats(n, q, ks, out);
    for (int i = 0; i < count; i++) printf("%d\n", out[i]);
    free(ks);
    free(out);
    return 0;
}
