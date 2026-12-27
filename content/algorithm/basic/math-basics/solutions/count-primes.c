#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

int count_primes(int n) {
    // <solve> return -1;
    bool *crossed = calloc((size_t)n + 1, sizeof *crossed); // 소수가 아니라고 지운 수
    int count = 0;
    for (int p = 2; p <= n; p++) {
        if (⟦crossed[p]⟧) continue;
        ⟦count++⟧; // 여기까지 안 지워졌으면 소수다
        for (long long x = ⟦(long long)p * p⟧; x <= n; x ⟦+= p⟧) crossed[x] = true;
    }
    free(crossed);
    return count;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    printf("%d\n", count_primes(n));
    return 0;
}
