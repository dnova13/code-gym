#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

// <solve> void count_papers(int n, int g[n][n], int *out) {
// <solve>     for (int i = 0; i < 2; i++) out[i] = -1;
// <solve> }
void cut(int n, int g[n][n], int y, int x, int size, int *count) {
    bool same = true;
    for (int r = y; r < y + size && same; r++) {
        for (int c = x; c < x + size; c++) if (⟦g[r][c] != g[y][x]⟧) same = false;
    }
    if (same) {
        ⟦count[g[y][x]]++⟧;
        return;
    }
    int half = ⟦size / 2⟧;
    for (int i = 0; i < 4; i++) cut(n, g, ⟦y + i / 2 * half⟧, x + i % 2 * half, half, count);
}

void count_papers(int n, int g[n][n], int *out) {
    out[0] = out[1] = 0;
    cut(n, g, 0, 0, n, out);
}
// <end>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int (*g)[n] = calloc(n + 1, sizeof *g);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (scanf("%d", &g[i][j]) != 1) return 1;
        }
    }
    int *out = calloc(2 + 1, sizeof *out);
    count_papers(n, g, out);
    for (int i = 0; i < 2; i++) printf("%d ", out[i]);
    printf("\n");
    free(g);
    free(out);
    return 0;
}
