#include <stdio.h>
#include <stdlib.h>

int level_max(int n, int tree[][3], int *out) {
    // <solve> return 0;
    int *queue = malloc((size_t)n * sizeof *queue);
    int head = 0, tail = 0, levels = 0;
    queue[tail++] = ⟦0⟧;
    while (⟦head < tail⟧) {
        int end = ⟦tail⟧, top = 0; // 여기까지가 한 층
        while (head < end) {
            int *node = tree[queue[⟦head++⟧]];
            if (node[0] > top) top = node[0];
            if (node[1] != -1) queue[⟦tail++⟧] = node[1];
            if (node[2] != -1) queue[tail++] = node[2];
        }
        out[levels++] = top;
    }
    free(queue);
    return levels;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int (*tree)[3] = calloc(n + 1, sizeof *tree);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < 3; j++) {
            if (scanf("%d", &tree[i][j]) != 1) return 1;
        }
    }
    int *out = calloc(n + 1, sizeof *out);
    int count = level_max(n, tree, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(tree);
    free(out);
    return 0;
}
