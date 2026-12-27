#include <stdio.h>
#include <stdlib.h>

// <solve> int count_walks(int h, int w, char grid[][8]) {
// <solve>     return -1;
// <solve> }
/* (y, x)에 서서 left칸이 남았을 때의 방법 수 */
int walk(int h, int w, char grid[][8], int y, int x, int left) {
    if (y < 0 || y >= h || x < 0 || x >= w || grid[y][x] != '.') return 0;
    if (⟦left == 1⟧) return 1; // 마지막 칸에 섰다
    grid[y][x] = ⟦'#'⟧; // 밟은 칸을 막고
    int ways = walk(h, w, grid, y + 1, x, left - 1) + walk(h, w, grid, y - 1, x, left - 1)
             + walk(h, w, grid, y, x + 1, left - 1) + walk(h, w, grid, y, x - 1, left - 1);
    grid[y][x] = ⟦'.'⟧; // 돌아가기 전에 되돌린다
    return ways;
}

int count_walks(int h, int w, char grid[][8]) {
    int empty = 0;
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < w; x++) empty += grid[y][x] == '.';
    }
    return walk(h, w, grid, 0, 0, ⟦empty⟧);
}
// <end>

int main(void) {
    int h;
    if (scanf("%d", &h) != 1) return 1;
    int w;
    if (scanf("%d", &w) != 1) return 1;
    char (*grid)[8] = calloc(h + 1, sizeof *grid);
    for (int i = 0; i < h; i++) {
        if (scanf("%7s", grid[i]) != 1) return 1;
    }
    printf("%d\n", count_walks(h, w, grid));
    free(grid);
    return 0;
}
