#include <limits.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

bool is_search_tree(int n, int nodes[][3]) {
    // <solve> return false;
    int *stack = malloc((n + 1) * sizeof *stack), size = 0, now = 1;
    long long before = LLONG_MIN; // 바로 앞에 본 값
    bool ok = true;
    while (now != 0 || size > 0) {
        while (now != 0) { // 왼쪽 끝까지 내려가며 쌓는다
            stack[size++] = now;
            now = ⟦nodes[now - 1][1]⟧;
        }
        now = stack[--size];
        int value = nodes[now - 1][0];
        if (⟦value <= before⟧) ok = false; // 왼쪽 → 나 → 오른쪽 순서로 늘 커져야 한다
        before = ⟦value⟧;
        now = ⟦nodes[now - 1][2]⟧;
    }
    free(stack);
    return ok;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int (*nodes)[3] = calloc(n + 1, sizeof *nodes);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < 3; j++) {
            if (scanf("%d", &nodes[i][j]) != 1) return 1;
        }
    }
    printf("%s\n", is_search_tree(n, nodes) ? "yes" : "no");
    free(nodes);
    return 0;
}
