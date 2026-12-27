#include <stdio.h>
#include <stdlib.h>

int circle_out(int n, int k, int *out) {
    // <solve> return 0;
    int *next = calloc(n, sizeof *next); // next[i]: i번 사람의 바로 다음 사람
    for (int i = 0; i < n; i++) next[i] = ⟦(i + 1) % n⟧; // 마지막은 처음으로 이어진다
    int prev = n - 1;
    for (int i = 0; i < n; i++) {
        for (int step = 1; step < k; step++) prev = ⟦next[prev]⟧;
        int gone = next[prev];
        next[prev] = ⟦next[gone]⟧; // 건너뛰게 이으면 빠진다
        out[i] = gone + 1;
    }
    free(next);
    return n;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int k;
    if (scanf("%d", &k) != 1) return 1;
    int *out = calloc(n + 1, sizeof *out);
    int count = circle_out(n, k, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
