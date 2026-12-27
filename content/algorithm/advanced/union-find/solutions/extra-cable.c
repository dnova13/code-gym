#include <stdio.h>
#include <stdlib.h>

// <solve> int first_extra(int n, int m, int cables[][2]) {
// <solve>     return -1;
// <solve> }
static int parent[50000];

int find(int x) {
    while (parent[x] != x) {
        parent[x] = ⟦parent[parent[x]]⟧;
        x = parent[x];
    }
    return ⟦x⟧;
}

int first_extra(int n, int m, int cables[][2]) {
    for (int i = 0; i < n; i++) parent[i] = i;
    for (int i = 0; i < m; i++) {
        int a = find(cables[i][0]), b = ⟦find(cables[i][1])⟧;
        if (⟦a == b⟧) return ⟦i + 1⟧; // 이미 이어져 있다
        ⟦parent[a] = b⟧;
    }
    return 0;
}
// <end>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int m;
    if (scanf("%d", &m) != 1) return 1;
    int (*cables)[2] = calloc(m + 1, sizeof *cables);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < 2; j++) {
            if (scanf("%d", &cables[i][j]) != 1) return 1;
        }
    }
    printf("%d\n", first_extra(n, m, cables));
    free(cables);
    return 0;
}
