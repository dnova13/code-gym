#include <limits.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>

int main(void) {
    int i = 2000000000;             // 보통 32비트
    int64_t big = 9000000000;       // 정확히 64비트
    double d = 0.1 + 0.2;
    bool ok = i > 0;
    char ch = 'A';
    const char *s = "hello";        // 문자열은 char 배열

    printf("%d %lld %d %c %s\n", i, (long long)big, ok, ch, s);
    printf("%.17f %d\n", d, d == 0.3); // 실수는 오차가 있다
    printf("%zu %zu %d\n", sizeof i, sizeof big, INT_MAX);
    return 0;
}
