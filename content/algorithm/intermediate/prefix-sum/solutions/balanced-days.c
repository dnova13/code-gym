#include <stdio.h>
#include <stdlib.h>

int longest_balanced(int n, const int *days) {
    // <solve> return -1;
    int *first = malloc((2 * (size_t)n + 1) * sizeof *first); // 합이 처음 나온 자리. 음수를 위해 n을 더한다
    for (int i = 0; i <= 2 * n; i++) first[i] = -1;
    first[⟦n⟧] = 0;
    int sum = 0, best = 0;
    for (int i = 0; i < n; i++) {
        sum += days[i] == 1 ? 1 : ⟦-1⟧;
        int start = first[⟦sum + n⟧];
        if (start < 0) first[sum + n] = i + 1;
        else if (i + 1 - start > best) best = ⟦i + 1 - start⟧;
    }
    free(first);
    return best;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *days = calloc(n + 1, sizeof *days);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &days[i]) != 1) return 1;
    }
    printf("%d\n", longest_balanced(n, days));
    free(days);
    return 0;
}
