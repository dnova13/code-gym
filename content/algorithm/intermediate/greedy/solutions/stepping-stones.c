#include <stdio.h>
#include <stdlib.h>

int min_jumps(int n, const int *reach) {
    // <solve> return -1;
    int count = 0;
    int end = 0, far = 0; // 지금 횟수로 갈 수 있는 끝, 한 번 더 뛰면 갈 수 있는 끝
    for (int i = 0; i < ⟦n - 1⟧; i++) {
        if (i + reach[i] > far) far = ⟦i + reach[i]⟧;
        if (i == ⟦end⟧) {
            if (⟦far == i⟧) return -1; // 더 나아가지 못한다
            count++;
            end = ⟦far⟧;
        }
    }
    return count;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *reach = calloc(n + 1, sizeof *reach);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &reach[i]) != 1) return 1;
    }
    printf("%d\n", min_jumps(n, reach));
    free(reach);
    return 0;
}
