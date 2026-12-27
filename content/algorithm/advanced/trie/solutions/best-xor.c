#include <stdio.h>
#include <stdlib.h>

// <solve> int best_xor(int n, const int *a) {
// <solve>     return -1;
// <solve> }
static int next[600001][2]; // next[노드][비트]: 아래 노드의 번호. 0은 없음

int best_xor(int n, const int *a) {
    int size = 1, best = 0;
    for (int i = 0; i < n; i++) {
        int node = 0, value = 0;
        for (int bit = ⟦29⟧; bit >= 0; bit--) { // 넣기
            int *child = &next[node][a[i] >> bit & 1];
            if (*child == 0) *child = ⟦size++⟧;
            node = *child;
        }
        node = 0;
        for (int bit = 29; bit >= 0; bit--) { // 다른 비트 쪽으로 내려가기
            int mine = a[i] >> bit & 1, other = next[node][⟦1 - mine⟧];
            if (other != 0) value |= ⟦1 << bit⟧;
            node = other != 0 ? other : ⟦next[node][mine]⟧;
        }
        if (value > best) best = value;
    }
    return best;
}
// <end>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = calloc(n + 1, sizeof *a);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
    }
    printf("%d\n", best_xor(n, a));
    free(a);
    return 0;
}
