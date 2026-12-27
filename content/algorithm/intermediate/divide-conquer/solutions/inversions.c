#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// <solve> long long count_inversions(int n, int *a) {
// <solve>     return -1;
// <solve> }
long long sort(int *a, int *temp, int from, int to) { // from 이상 to 미만을 정렬하고 뒤바뀐 짝을 센다
    if (to - from <= 1) return ⟦0⟧;
    int mid = (from + to) / 2;
    long long count = sort(a, temp, from, mid) + ⟦sort(a, temp, mid, to)⟧;
    for (int i = from, j = mid, k = from; k < to; k++) {
        if (j == to || (i < mid && ⟦a[i] <= a[j]⟧)) temp[k] = a[i++];
        else {
            temp[k] = a[j++];
            count += ⟦mid - i⟧; // 왼쪽에 남은 것이 모두 더 크다
        }
    }
    memcpy(a + from, temp + from, (size_t)(to - from) * sizeof *a);
    return count;
}

long long count_inversions(int n, int *a) {
    int *temp = malloc((size_t)n * sizeof *temp);
    long long count = sort(a, temp, 0, n);
    free(temp);
    return count;
}
// <end>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = calloc(n + 1, sizeof *a);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
    }
    printf("%lld\n", count_inversions(n, a));
    free(a);
    return 0;
}
