#include <stdio.h>
#include <stdlib.h>

int count_peaks(int n, const int *a) {
    // <solve> return -1;
    int count = 0;
    for (int i = ⟦1⟧; i < ⟦n - 1⟧; i++) { // 양쪽 끝은 이웃이 하나라 뺀다
        if (⟦a[i - 1] < a[i] && a[i] > a[i + 1]⟧) count++;
    }
    return count;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = calloc(n + 1, sizeof *a);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
    }
    printf("%d\n", count_peaks(n, a));
    free(a);
    return 0;
}
