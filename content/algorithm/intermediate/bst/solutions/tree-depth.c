#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

int tree_depth(int n, const int *a) {
    // <solve> return -1;
    int (*child)[2] = calloc(n, sizeof *child); // child[i]: i번째 값의 왼쪽과 오른쪽. 0은 없음
    int deepest = 1;
    for (int i = 1; i < n; i++) {
        int at = 0, depth = 2; // 맨 위는 늘 처음 넣은 값
        while (true) {
            int side = ⟦a[i] > a[at]⟧; // 0은 왼쪽, 1은 오른쪽
            if (child[at][side] == ⟦0⟧) {
                child[at][side] = ⟦i⟧; // 빈자리를 만났다
                break;
            }
            at = ⟦child[at][side]⟧;
            depth++;
        }
        if (depth > deepest) deepest = depth;
    }
    free(child);
    return deepest;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = calloc(n + 1, sizeof *a);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
    }
    printf("%d\n", tree_depth(n, a));
    free(a);
    return 0;
}
