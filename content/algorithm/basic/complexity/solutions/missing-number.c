#include <stdio.h>
#include <stdlib.h>

int missing_number(int n, const int *a) {
    // <solve> return -1;
    long long sum = ⟦(long long)(n + 1) * (n + 2) / 2⟧; // 1부터 n+1까지의 합. int로는 넘친다
    for (int i = 0; i < n; i++) sum ⟦-=⟧ a[i];
    return (int)sum;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = calloc(n + 1, sizeof *a);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
    }
    printf("%d\n", missing_number(n, a));
    free(a);
    return 0;
}
