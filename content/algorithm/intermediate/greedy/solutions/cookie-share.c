#include <stdio.h>
#include <stdlib.h>

int ascending(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int happy_kids(int n, int m, int *want, int *size) {
    // <solve> return -1;
    qsort(want, n, sizeof *want, ascending);
    qsort(⟦size⟧, m, sizeof *size, ascending);
    int kid = 0;
    for (int i = 0; i < m && ⟦kid < n⟧; i++) { // 작은 과자부터
        if (⟦size[i] >= want[kid]⟧) ⟦kid++⟧; // 가장 적게 바라는 아이에게 준다. 모자라면 이 과자는 버린다
    }
    return kid;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int m;
    if (scanf("%d", &m) != 1) return 1;
    int *want = calloc(n + 1, sizeof *want);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &want[i]) != 1) return 1;
    }
    int *size = calloc(m + 1, sizeof *size);
    for (int i = 0; i < m; i++) {
        if (scanf("%d", &size[i]) != 1) return 1;
    }
    printf("%d\n", happy_kids(n, m, want, size));
    free(want);
    free(size);
    return 0;
}
