#include <stdio.h>
#include <stdlib.h>

// <solve> int same_club(int n, int q, int events[][3], int *out) {
// <solve>     return 0;
// <solve> }
int find(int *parent, int x) { // 모임의 대표
    while (⟦parent[x] != x⟧) {
        parent[x] = ⟦parent[parent[x]]⟧;
        x = parent[x];
    }
    return x;
}

int same_club(int n, int q, int events[][3], int *out) {
    int *parent = malloc((size_t)n * sizeof *parent), count = 0;
    for (int i = 0; i < n; i++) parent[i] = ⟦i⟧;
    for (int i = 0; i < q; i++) {
        int a = find(parent, events[i][1]), b = find(parent, events[i][2]);
        if (events[i][0] == 0) ⟦parent[a] = b⟧;
        else out[count++] = ⟦a == b⟧;
    }
    free(parent);
    return count;
}
// <end>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int q;
    if (scanf("%d", &q) != 1) return 1;
    int (*events)[3] = calloc(q + 1, sizeof *events);
    for (int i = 0; i < q; i++) {
        for (int j = 0; j < 3; j++) {
            if (scanf("%d", &events[i][j]) != 1) return 1;
        }
    }
    int *out = calloc(q + 1, sizeof *out);
    int count = same_club(n, q, events, out);
    for (int i = 0; i < count; i++) printf("%d\n", out[i]);
    free(events);
    free(out);
    return 0;
}
