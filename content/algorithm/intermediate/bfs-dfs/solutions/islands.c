#include <stdio.h>
#include <stdlib.h>

int count_islands(int h, int w, int g[h][w]) {
    // <solve> return -1;
    int count = 0, top = 0;
    int *stack = malloc((size_t)(h * w) * sizeof *stack);
    const int dy[] = {0, 1, 0, -1}, dx[] = {1, 0, -1, 0};
    for (int start = 0; start < h * w; start++) {
        if (g[start / w][start % w] == 0) continue;
        ⟦count++⟧;
        g[start / w][start % w] = 0; // 들른 땅은 바다로 바꾼다
        stack[top++] = start;
        while (⟦top > 0⟧) {
            int at = stack[⟦--top⟧];
            for (int d = 0; d < 4; d++) {
                int y = at / w + dy[d], x = at % w + dx[d];
                if (y < 0 || y >= h || x < 0 || x >= w || g[y][x] == 0) continue;
                g[y][x] = ⟦0⟧;
                stack[top++] = y * w + x;
            }
        }
    }
    free(stack);
    return count;
    // <end>
}

int main(void) {
    int h;
    if (scanf("%d", &h) != 1) return 1;
    int w;
    if (scanf("%d", &w) != 1) return 1;
    int (*g)[w] = calloc(h + 1, sizeof *g);
    for (int i = 0; i < h; i++) {
        for (int j = 0; j < w; j++) {
            if (scanf("%d", &g[i][j]) != 1) return 1;
        }
    }
    printf("%d\n", count_islands(h, w, g));
    free(g);
    return 0;
}
