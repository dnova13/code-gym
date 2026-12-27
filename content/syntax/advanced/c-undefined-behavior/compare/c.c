#include <limits.h>
#include <stdbool.h>
#include <stdio.h>

// 더하기 전에 확인해서 넘침을 막는다
bool safe_add(int a, int b, int *out) {
    if (b > 0 && a > INT_MAX - b) return false;
    if (b < 0 && a < INT_MIN - b) return false;
    *out = a + b;
    return true;
}

int main(void) {
    int result;
    printf("%d\n", safe_add(1, 2, &result) ? result : -1);
    printf("%s\n", safe_add(INT_MAX, 1, &result) ? "성공" : "넘침");

    unsigned int u = UINT_MAX;
    printf("%u\n", u + 1);   // unsigned는 0으로 돌아가도록 정해져 있다
    return 0;
}
