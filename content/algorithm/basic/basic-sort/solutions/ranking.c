#include <stdio.h>
#include <stdlib.h>

// <solve> int ranking(int n, int rows[][2], int *out) {
// <solve>     return 0;
// <solve> }
static int (*table)[2]; // 비교 함수가 볼 수 있게 밖에 둔다

int compare(const void *a, const void *b) {
    int i = *(const int *)a, j = *(const int *)b;
    const int *x = table[i - 1], *y = table[j - 1];
    if (x[0] != y[0]) return ⟦y[0] - x[0]⟧; // 많이 맞힌 쪽이 먼저
    if (x[1] != y[1]) return ⟦x[1] - y[1]⟧;
    return ⟦i - j⟧;
}

int ranking(int n, int rows[][2], int *out) {
    table = rows;
    for (int i = 0; i < n; i++) out[i] = i + 1;
    ⟦qsort⟧(out, (size_t)n, sizeof *out, compare);
    return n;
}
// <end>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int (*rows)[2] = calloc(n + 1, sizeof *rows);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < 2; j++) {
            if (scanf("%d", &rows[i][j]) != 1) return 1;
        }
    }
    int *out = calloc(n + 1, sizeof *out);
    int count = ranking(n, rows, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(rows);
    free(out);
    return 0;
}
