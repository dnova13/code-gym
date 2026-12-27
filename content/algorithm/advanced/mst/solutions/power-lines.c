#include <stdio.h>
#include <stdlib.h>

// <solve> int power_lines(int n, int m, int lines[][3]) {
// <solve>     return -1;
// <solve> }
static int parent[20000];

int find(int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int by_cost(const void *a, const void *b) {
    return ((const int *)a)[⟦2⟧] - ((const int *)b)[⟦2⟧];
}

int power_lines(int n, int m, int lines[][3]) {
    for (int i = 0; i < n; i++) parent[i] = i;
    qsort(lines, (size_t)m, sizeof lines[0], ⟦by_cost⟧); // 싼 것부터
    int total = 0, picked = 0;
    for (int i = 0; i < m; i++) {
        int a = find(lines[i][0]), b = find(lines[i][1]);
        if (⟦a == b⟧) continue; // 이미 이어져 있다
        ⟦parent[a] = b⟧;
        total += lines[i][2];
        picked++;
    }
    return picked == ⟦n - 1⟧ ? total : -1;
}
// <end>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int m;
    if (scanf("%d", &m) != 1) return 1;
    int (*lines)[3] = calloc(m + 1, sizeof *lines);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < 3; j++) {
            if (scanf("%d", &lines[i][j]) != 1) return 1;
        }
    }
    printf("%d\n", power_lines(n, m, lines));
    free(lines);
    return 0;
}
