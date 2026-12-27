#include <stdio.h>
#include <stdlib.h>

/* 무리의 대표를 찾는다. 지나간 길을 줄여 둔다 */
int find(int *parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

int groups_after(int n, int m, int bridges[][2], int *out) {
    // <solve> return 0;
    int *parent = malloc((n + 1) * sizeof *parent);
    for (int i = 0; i <= n; i++) parent[i] = i;
    int groups = ⟦n⟧; // 다리가 모두 끊긴 마지막 모습에서 시작한다
    for (int i = ⟦m - 1⟧; i >= 0; i--) {
        out[i] = ⟦groups⟧; // i번까지 끊긴 모습
        int a = find(parent, bridges[i][0]), b = find(parent, bridges[i][1]);
        if (⟦a != b⟧) { // 시간을 거꾸로 돌리면 끊는 것이 잇는 것이 된다
            parent[a] = ⟦b⟧;
            groups--;
        }
    }
    free(parent);
    return m;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int m;
    if (scanf("%d", &m) != 1) return 1;
    int (*bridges)[2] = calloc(m + 1, sizeof *bridges);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < 2; j++) {
            if (scanf("%d", &bridges[i][j]) != 1) return 1;
        }
    }
    int *out = calloc(m + 1, sizeof *out);
    int count = groups_after(n, m, bridges, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(bridges);
    free(out);
    return 0;
}
