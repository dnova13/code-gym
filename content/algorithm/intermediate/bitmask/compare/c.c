#include <stdio.h>

int subset_sum(int n, const int *a, int target) {
    int count = 0;
    for (int mask = 0; mask < 1 << n; mask++) { // 모든 부분집합
        int sum = 0;
        for (int i = 0; i < n; i++) if (mask >> i & 1) sum += a[i];
        if (sum == target) count++;
    }
    return count;
}

int main(void) {
    int n = 4;
    int a[] = {3, 1, 4, 2};
    int target = 5;
    printf("%d\n", subset_sum(n, a, target));
    return 0;
}
