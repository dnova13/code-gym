#include <stdbool.h>
#include <stdio.h>

bool is_prime(int x) {
    if (x < 2) return false;
    for (int d = 2; (long long)d * d <= x; d++) { // √x까지만 보면 된다
        if (x % d == 0) return false;
    }
    return true;
}

int main(void) {
    {
        int x = 97;
        printf("%s\n", is_prime(x) ? "yes" : "no");
    }
    {
        int x = 91;
        printf("%s\n", is_prime(x) ? "yes" : "no");
    }
    return 0;
}
