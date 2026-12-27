#include <stdio.h>
#include <stdlib.h>

int visit(int tree[][2], int node, int *out, int count) { // 지금까지 적은 수를 주고받는다
    if (node == -1) return count;
    count = visit(tree, tree[node][0], out, count);
    out[count++] = node; // 이 줄이 맨 위면 전위, 맨 아래면 후위
    return visit(tree, tree[node][1], out, count);
}

int inorder(int n, int tree[][2], int *out) {
    return visit(tree, 0, out, 0);
}

int main(void) {
    int n = 5;
    int tree[][2] = {{1, 2}, {3, 4}, {-1, -1}, {-1, -1}, {-1, -1}};
    int *out = calloc(n + 1, sizeof *out);
    int count = inorder(n, tree, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
