#include <stdio.h>
#include <stdlib.h>

/* 키마다 횟수를 세는 해시 표. 크기는 2의 거듭제곱 */
enum { SIZE = 1 << 18 };
static int keys[SIZE], counts[SIZE];

/* 키의 자리. 처음 보는 키면 counts가 0인 빈 자리 */
int slot(int key) {
    unsigned at = (unsigned)key * 2654435769u >> 14;
    while (counts[at] > 0 && keys[at] != key) at = (at + 1) & (SIZE - 1);
    return (int)at;
}

long long count_pairs(int n, int target, const int *a) {
    // <solve> return -1;
    long long count = 0;
    for (int i = 0; i < n; i++) {
        count += counts[slot(⟦target - a[i]⟧)];
        int at = ⟦slot(a[i])⟧;
        keys[at] = a[i];
        counts[at]⟦++⟧;
    }
    return count;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int target;
    if (scanf("%d", &target) != 1) return 1;
    int *a = calloc(n + 1, sizeof *a);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
    }
    printf("%lld\n", count_pairs(n, target, a));
    free(a);
    return 0;
}
