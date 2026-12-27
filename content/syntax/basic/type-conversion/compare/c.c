#include <stdio.h>
#include <stdlib.h>

int main(void) {
    char *end;
    long n = strtol("42", &end, 10);  // 문자열 → 정수
    int ok = (*end == '\0');          // 끝까지 읽었는지 확인

    double d = (double)n;             // 정수 → 실수
    int cut = (int)3.9;               // 소수점 버림

    char s[16];
    snprintf(s, sizeof s, "%ld", n);  // 정수 → 문자열

    printf("%ld %d %.1f %d %s\n", n, ok, d, cut, s);
    return 0;
}
