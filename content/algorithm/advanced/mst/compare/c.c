#include <stdio.h>
#include <stdlib.h>

int find(int *parent, int x) {
    return parent[x] == x ? x : (parent[x] = find(parent, parent[x]));
}

int by_cost(const void *a, const void *b) {
    return ((const int *)a)[2] - ((const int *)b)[2];
}

int cheapest(int n, int m, int edges[][3]) {
    int parent[16], total = 0;
    for (int i = 0; i < n; i++) parent[i] = i;
    qsort(edges, (size_t)m, sizeof edges[0], by_cost); // 싼 선부터
    for (int i = 0; i < m; i++) {
        int a = find(parent, edges[i][0]), b = find(parent, edges[i][1]);
        if (a == b) continue; // 고리가 생긴다
        parent[a] = b;
        total += edges[i][2];
    }
    return total;
}

int main(void) {
    int n = 4;
    int m = 4;
    int edges[][3] = {{0, 1, 3}, {0, 2, 2}, {1, 2, 1}, {2, 3, 4}};
    printf("%d\n", cheapest(n, m, edges));
    return 0;
}
