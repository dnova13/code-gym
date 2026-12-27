#include <stdio.h>
#include <stdlib.h>

void merge_sort(int n, const int *a, int *out) {
    if (n <= 1) {
        if (n == 1) out[0] = a[0];
        return;
    }
    int mid = n / 2, left[64], right[64];
    merge_sort(mid, a, left); // 나눠서 풀기
    merge_sort(n - mid, a + mid, right);
    for (int i = 0, j = 0, k = 0; k < n; k++) { // 합치기: 맨 앞끼리 비교해 작은 것부터
        out[k] = j == n - mid || (i < mid && left[i] <= right[j]) ? left[i++] : right[j++];
    }
}

int main(void) {
    int n = 5;
    int a[] = {5, 2, 8, 1, 6};
    int *out = calloc(n + 1, sizeof *out);
    merge_sort(n, a, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
