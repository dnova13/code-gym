#include <stdio.h>
#include <stdlib.h>

int longest_growth(int n, const int *a) {
    // <solve> return -1;
    int *tail = malloc(n * sizeof *tail); // tail[k]: 길이 k+1로 고른 것들의 끝값 중 가장 작은 값
    int size = 0;
    for (int i = 0; i < n; i++) {
        int low = 0, high = size;
        while (low < high) { // a[i] 이상인 첫 자리를 이분 탐색으로 찾는다
            int mid = (low + high) / 2;
            if (⟦tail[mid] < a[i]⟧) low = ⟦mid + 1⟧;
            else high = ⟦mid⟧;
        }
        tail[low] = ⟦a[i]⟧; // 끝값을 더 작게 바꾸거나, 맨 뒤에 붙인다
        if (⟦low == size⟧) size++;
    }
    free(tail);
    return size;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = calloc(n + 1, sizeof *a);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
    }
    printf("%d\n", longest_growth(n, a));
    free(a);
    return 0;
}
