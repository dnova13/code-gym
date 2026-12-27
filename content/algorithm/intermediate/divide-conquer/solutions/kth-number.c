#include <stdio.h>
#include <stdlib.h>

int kth_number(int n, int k, int *a) {
    // <solve> return -1;
    int left = 0, right = n - 1, target = ⟦k - 1⟧; // 0부터 세는 자리
    while (left < right) {
        int pivot = a[left + (right - left) / 2], i = left, j = right;
        while (i <= j) { // 기준보다 작은 것은 왼쪽, 큰 것은 오른쪽으로
            while (a[i] < pivot) i++;
            while (⟦a[j] > pivot⟧) j--;
            if (i <= j) {
                int tmp = a[i];
                a[i++] = a[j];
                a[j--] = tmp;
            }
        }
        if (target <= j) ⟦right = j⟧; // 답이 있는 쪽만 남긴다
        else if (target >= i) ⟦left = i⟧;
        else break; // 기준과 같은 값들 사이
    }
    return a[target];
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int k;
    if (scanf("%d", &k) != 1) return 1;
    int *a = calloc(n + 1, sizeof *a);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
    }
    printf("%d\n", kth_number(n, k, a));
    free(a);
    return 0;
}
