#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

int common_boss(int n, int x, int y, int nodes[][3]) {
    // <solve> return -1;
    int now = ⟦1⟧;
    while (true) {
        int value = nodes[now - 1][0];
        if (⟦x < value && y < value⟧) now = ⟦nodes[now - 1][1]⟧; // 둘 다 왼쪽에 있다
        else if (⟦x > value && y > value⟧) now = nodes[now - 1][2]; // 둘 다 오른쪽에 있다
        else return ⟦value⟧; // 여기서 갈라진다
    }
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int x;
    if (scanf("%d", &x) != 1) return 1;
    int y;
    if (scanf("%d", &y) != 1) return 1;
    int (*nodes)[3] = calloc(n + 1, sizeof *nodes);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < 3; j++) {
            if (scanf("%d", &nodes[i][j]) != 1) return 1;
        }
    }
    printf("%d\n", common_boss(n, x, y, nodes));
    free(nodes);
    return 0;
}
