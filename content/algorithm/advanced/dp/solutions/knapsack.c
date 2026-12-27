#include <stdio.h>
#include <stdlib.h>

int pack(int n, int limit, int items[][2]) {
    // <solve> return -1;
    int best[10001] = {0}; // best[w]: 무게 w까지 담을 때의 가장 큰 가치
    for (int i = 0; i < n; i++) {
        int weight = items[i][0], value = items[i][1];
        for (int w = ⟦limit⟧; w >= weight; ⟦w--⟧) { // 큰 쪽부터 채워야 한 번만 담는다
            if (⟦best[w - weight] + value⟧ > best[w]) best[w] = best[w - weight] + value;
        }
    }
    return best[⟦limit⟧];
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int limit;
    if (scanf("%d", &limit) != 1) return 1;
    int (*items)[2] = calloc(n + 1, sizeof *items);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < 2; j++) {
            if (scanf("%d", &items[i][j]) != 1) return 1;
        }
    }
    printf("%d\n", pack(n, limit, items));
    free(items);
    return 0;
}
