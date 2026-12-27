#include <stdio.h>

int power_mod(int a, int b, int m) {
    // <solve> return -1;
    long long result = ⟦1 % m⟧, base = a % m;
    for (; b > 0; ⟦b /= 2⟧) {
        if (⟦b % 2 == 1⟧) result = result * base % m; // 홀수면 하나를 꺼내 곱한다
        base = ⟦base * base % m⟧; // 밑을 제곱하면 지수가 반이 된다
    }
    return (int)result;
    // <end>
}

int main(void) {
    int a;
    if (scanf("%d", &a) != 1) return 1;
    int b;
    if (scanf("%d", &b) != 1) return 1;
    int m;
    if (scanf("%d", &m) != 1) return 1;
    printf("%d\n", power_mod(a, b, m));
    return 0;
}
