#include <stdio.h>

int max_window(int n, const int *a, int k) {
    int sum = 0;
    for (int i = 0; i < k; i++) sum += a[i];
    int best = sum;
    for (int r = k; r < n; r++) {
        sum += a[r] - a[r - k]; // 새 값을 넣고 맨 왼쪽을 뺀다
        if (sum > best) best = sum;
    }
    return best;
}

int main(void) {
    int n = 5;
    int a[] = {1, 5, 2, 7, 3};
    int k = 2;
    printf("%d\n", max_window(n, a, k));
    return 0;
}
