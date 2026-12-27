#include <stdio.h>

int gcd(int a, int b) {
    return ⟦b == 0⟧ ? a : gcd(b, ⟦a % b⟧);
}

long long meet_again(int a, int b) {
    // <solve> return -1;
    return (long long)⟦(a / gcd(a, b))⟧ * b; // 먼저 나누고, 곱하기 전에 long long으로 바꾼다
    // <end>
}

int main(void) {
    int a;
    if (scanf("%d", &a) != 1) return 1;
    int b;
    if (scanf("%d", &b) != 1) return 1;
    printf("%lld\n", meet_again(a, b));
    return 0;
}
