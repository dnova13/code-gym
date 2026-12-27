#include <stdio.h>
#include <stdlib.h>

int loop_length(int n, const int *next) {
    // <solve> return -1;
    int slow = 0, fast = 0;
    do {
        if (fast == -1 || ⟦next[fast] == -1⟧) return 0; // 밖으로 나갔다
        slow = next[slow];
        fast = ⟦next[next[fast]]⟧;
    } while (⟦slow != fast⟧);

    int count = 1;
    for (int at = next[slow]; at != ⟦slow⟧; at = next[at]) count++;
    return count;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *next = calloc(n + 1, sizeof *next);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &next[i]) != 1) return 1;
    }
    printf("%d\n", loop_length(n, next));
    free(next);
    return 0;
}
