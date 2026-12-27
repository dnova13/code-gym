#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int value;
    struct Node *left, *right;
} Node;

/* 넣은 뒤의 맨 위 노드를 돌려준다 */
Node *insert(Node *node, int value) {
    if (node == NULL) {
        node = calloc(1, sizeof *node);
        node->value = value;
    } else if (value < node->value) {
        node->left = insert(node->left, value); // 작으면 왼쪽
    } else {
        node->right = insert(node->right, value); // 크면 오른쪽
    }
    return node;
}

/* 왼쪽 → 나 → 오른쪽 순서로 적으면 정렬된 순서가 된다. 적은 노드는 푼다 */
int walk(Node *node, int *out, int count) {
    if (node == NULL) return count;
    count = walk(node->left, out, count);
    out[count++] = node->value;
    count = walk(node->right, out, count);
    free(node);
    return count;
}

int sorted_order(int n, const int *a, int *out) {
    Node *root = NULL;
    for (int i = 0; i < n; i++) root = insert(root, a[i]);
    return walk(root, out, 0);
}

int main(void) {
    int a[] = {5, 3, 8, 1, 4};
    int n = 5;
    int *out = calloc(n + 1, sizeof *out);
    int count = sorted_order(n, a, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
