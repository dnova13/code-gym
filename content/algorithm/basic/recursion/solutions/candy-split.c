#include <stdio.h>

int count_splits(int n, int k) {
    // <solve> return -1;
    if (n == 0) return ⟦1⟧; // 딱 맞게 나눴다
    if (⟦n < 0 || k == 0⟧) return 0; // 넘쳤거나 쓸 수 있는 크기가 없다
    return ⟦count_splits(n - k, k)⟧ // k개짜리 무더기를 하나 만든다
         + ⟦count_splits(n, k - 1)⟧; // k개짜리는 이제 안 만든다
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int k;
    if (scanf("%d", &k) != 1) return 1;
    printf("%d\n", count_splits(n, k));
    return 0;
}
