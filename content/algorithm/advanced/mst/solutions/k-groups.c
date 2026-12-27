#include <stdio.h>
#include <stdlib.h>

int find(int *parent, int x) { // 무리의 대표
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

int by_cost(const void *a, const void *b) {
    return ((const int *)a)[2] - ((const int *)b)[2];
}

int join_cost(int n, int m, int k, int cables[][3]) {
    // <solve> return -1;
    int *parent = malloc((n + 1) * sizeof *parent);
    for (int i = 0; i <= n; i++) parent[i] = i;
    ⟦qsort⟧(cables, m, sizeof *cables, by_cost); // 싼 줄부터
    int groups = n, total = 0;
    for (int i = 0; i < m && ⟦groups > k⟧; i++) { // 무리가 k개가 되면 멈춘다
        int a = find(parent, cables[i][0]), b = find(parent, cables[i][1]);
        if (⟦a == b⟧) continue; // 이미 이어졌다
        parent[a] = b;
        total += ⟦cables[i][2]⟧;
        ⟦groups--⟧;
    }
    free(parent);
    return total;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int m;
    if (scanf("%d", &m) != 1) return 1;
    int k;
    if (scanf("%d", &k) != 1) return 1;
    int (*cables)[3] = calloc(m + 1, sizeof *cables);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < 3; j++) {
            if (scanf("%d", &cables[i][j]) != 1) return 1;
        }
    }
    printf("%d\n", join_cost(n, m, k, cables));
    free(cables);
    return 0;
}
