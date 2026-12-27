#include <stdio.h>

int count_divisors(long long x) {
    // <solve> return -1;
    int count = 0;
    for (long long d = 1; ⟦d * d <= x⟧; d++) {
        if (x % d == 0) {
            count += ⟦d * d == x⟧ ? 1 : ⟦2⟧;
        }
    }
    return count;
    // <end>
}

int main(void) {
    long long x;
    if (scanf("%lld", &x) != 1) return 1;
    printf("%d\n", count_divisors(x));
    return 0;
}
