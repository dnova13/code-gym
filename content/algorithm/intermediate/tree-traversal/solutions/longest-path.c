#include <stdio.h>
#include <stdlib.h>

// <solve> int longest_path(int n, int tree[][2]) {
// <solve>     return -1;
// <solve> }
int height(int tree[][2], int node, int *best) { // 아래로 가장 긴 길의 노드 수
    if (node == -1) return ⟦0⟧;
    int left = height(tree, tree[node][0], best);
    int right = height(tree, tree[node][1], best);
    if (left + right > *best) *best = ⟦left + right⟧;
    return ⟦1 + (left > right ? left : right)⟧;
}

int longest_path(int n, int tree[][2]) {
    int best = 0;
    height(tree, 0, ⟦&best⟧);
    return best;
}
// <end>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int (*tree)[2] = calloc(n + 1, sizeof *tree);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < 2; j++) {
            if (scanf("%d", &tree[i][j]) != 1) return 1;
        }
    }
    printf("%d\n", longest_path(n, tree));
    free(tree);
    return 0;
}
