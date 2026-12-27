#include <stdio.h>
#include <stdlib.h>

// <solve> int max_meetings(int n, int rows[][2]) {
// <solve>     return -1;
// <solve> }
int by_end(const void *a, const void *b) {
    return ((const int *)a)[⟦1⟧] - ((const int *)b)[⟦1⟧];
}

int max_meetings(int n, int rows[][2]) {
    qsort(rows, (size_t)n, sizeof rows[0], ⟦by_end⟧);
    int count = 0, free_at = 0; // 회의실이 비는 시각
    for (int i = 0; i < n; i++) {
        if (⟦rows[i][0] >= free_at⟧) {
            count++;
            free_at = ⟦rows[i][1]⟧;
        }
    }
    return count;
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
    printf("%d\n", max_meetings(n, rows));
    free(rows);
    return 0;
}
