#include <stdio.h>
#include <stdlib.h>

int prime_factors(int n, int *out) {
    int count = 0;
    for (int p = 2; p * p <= n; p++) { // √n까지만 본다
        while (n % p == 0) { // 나누어떨어지는 동안 계속 나눈다
            out[count++] = p;
            n /= p;
        }
    }
    if (n > 1) out[count++] = n; // 남은 수도 소수다
    return count;
}

int main(void) {
    int n = 360;
    int *out = calloc(32, sizeof *out);
    int count = prime_factors(n, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
