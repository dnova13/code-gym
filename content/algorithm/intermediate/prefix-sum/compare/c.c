#include <stdio.h>

int count_sum(int n, const int *a, int k) {
    int sums[64] = {0}; // sums[i]: 앞의 i개의 합
    int count = 0;
    for (int i = 0; i < n; i++) sums[i + 1] = sums[i] + a[i];
    for (int l = 0; l < n; l++) { // 해시 표가 없어서 구간을 모두 본다. 구간 합은 뺄셈 한 번
        for (int r = l + 1; r <= n; r++) count += sums[r] - sums[l] == k;
    }
    return count;
}

int main(void) {
    int n = 5;
    int a[] = {1, 2, -1, 1, 2};
    int k = 3;
    printf("%d\n", count_sum(n, a, k));
    return 0;
}
