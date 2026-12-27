#include <math.h>
#include <stdio.h>

int main(void) {
    printf("%d %.1f %d %d\n", 7 / 2, 7 / 2.0, 7 % 3, -7 % 3);
    printf("%.0f\n", pow(2, 3));

    int n = 5;
    printf("%s\n", n % 2 == 0 ? "짝수" : "홀수");
    printf("%d\n", n >= 1 && n <= 10); // 참은 1, 거짓은 0

    int i = 1;
    int before = i++;  // 쓰고 나서 늘린다
    int after = ++i;   // 늘리고 나서 쓴다
    printf("%d %d %d\n", before, after, 5 & 3);
    return 0;
}
