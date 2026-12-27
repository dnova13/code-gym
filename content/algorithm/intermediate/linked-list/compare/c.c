#include <stdio.h>

typedef struct Node {
    int value;
    struct Node *next;
} Node;

int middle(int n, const int *a) {
    Node nodes[16]; // 여기서는 배열에 두어 free가 필요 없다
    for (int i = 0; i < n; i++) nodes[i] = (Node){a[i], i + 1 < n ? &nodes[i + 1] : NULL};
    Node *slow = nodes, *fast = nodes;
    while (fast != NULL && fast->next != NULL) { // 토끼는 두 칸, 거북이는 한 칸
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow->value;
}

int main(void) {
    int n = 5;
    int a[] = {1, 2, 3, 4, 5};
    printf("%d\n", middle(n, a));
    return 0;
}
