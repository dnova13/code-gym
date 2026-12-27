#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int value;
    struct Node *next;
} Node;

int reversed(int n, const int *a, int *out) {
    // <solve> return 0;
    Node *head = NULL;
    for (int i = n - 1; i >= 0; i--) {
        Node *node = malloc(sizeof *node);
        *node = (Node){a[i], head};
        head = node;
    }

    Node *prev = ⟦NULL⟧;
    for (Node *node = head; node != NULL;) {
        Node *next = ⟦node->next⟧;
        node->next = ⟦prev⟧;
        prev = ⟦node⟧;
        node = next;
    }

    int count = 0;
    for (Node *node = ⟦prev⟧; node != NULL;) {
        Node *next = node->next;
        out[count++] = node->value;
        free(node);
        node = next;
    }
    return count;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = calloc(n + 1, sizeof *a);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
    }
    int *out = calloc(n + 1, sizeof *out);
    int count = reversed(n, a, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(a);
    free(out);
    return 0;
}
