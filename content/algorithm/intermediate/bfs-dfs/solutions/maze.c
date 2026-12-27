#include <stdio.h>
#include <stdlib.h>

int escape(int h, int w, int g[h][w]) {
    // <solve> return -1;
    int size = h * w, head = 0, tail = 0;
    int *dist = malloc((size_t)size * sizeof *dist), *queue = malloc((size_t)size * sizeof *queue);
    for (int i = 0; i < size; i++) dist[i] = ⟦-1⟧;
    dist[0] = 0;
    queue[tail++] = 0;
    const int dy[] = {0, 1, 0, -1}, dx[] = {1, 0, -1, 0};
    while (⟦head < tail⟧) {
        int at = queue[head++];
        for (int d = 0; d < 4; d++) {
            int y = at / w + dy[d], x = at % w + dx[d];
            if (y < 0 || y >= h || x < 0 || x >= w || ⟦g[y][x] == 1⟧) continue;
            int to = y * w + x;
            if (dist[to] != -1) continue;
            dist[to] = ⟦dist[at] + 1⟧;
            queue[⟦tail++⟧] = to;
        }
    }
    int answer = dist[size - 1];
    free(dist);
    free(queue);
    return answer;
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
    printf("%d\n", escape(h, w, g));
    free(g);
    return 0;
}
