#include <stdio.h>
#include <stdlib.h>

void spiral(int h, int w, int g[h][w], int *out) {
    // <solve> for (int i = 0; i < h * w; i++) out[i] = -1;
    int k = 0, top = 0, bottom = h - 1, left = 0, right = w - 1;
    while (⟦top <= bottom && left <= right⟧) {
        for (int x = left; x <= right; x++) out[k++] = g[top][x];
        ⟦top++⟧;
        for (int y = top; y <= bottom; y++) out[k++] = g[y][⟦right⟧];
        right--;
        for (int x = right; ⟦top <= bottom⟧ && x >= left; x--) out[k++] = g[bottom][x];
        bottom--;
        for (int y = bottom; left <= right && y >= ⟦top⟧; y--) out[k++] = g[y][left];
        left++;
    }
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
    int *out = calloc(h * w + 1, sizeof *out);
    spiral(h, w, g, out);
    for (int i = 0; i < h * w; i++) printf("%d ", out[i]);
    printf("\n");
    free(g);
    free(out);
    return 0;
}
