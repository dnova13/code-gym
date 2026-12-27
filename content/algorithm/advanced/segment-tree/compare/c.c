#include <stdio.h>
#include <stdlib.h>

#define SIZE 8 // n 이상인 2의 거듭제곱
static int tree[2 * SIZE];

void set(int at, int value) {
    int i = at + SIZE;
    tree[i] = value;
    for (i /= 2; i >= 1; i /= 2) tree[i] = tree[2 * i] + tree[2 * i + 1];
}

int sum(int from, int to) { // 양 끝을 포함
    int total = 0;
    for (int l = from + SIZE, r = to + SIZE + 1; l < r; l /= 2, r /= 2) {
        if (l % 2 == 1) total += tree[l++];
        if (r % 2 == 1) total += tree[--r];
    }
    return total;
}

int sums(int n, const int *a, int *out) {
    for (int i = 0; i < n; i++) set(i, a[i]);
    out[0] = sum(1, 3);
    set(1, 5);
    out[1] = sum(1, 3);
    out[2] = sum(0, 1);
    return 3;
}

int main(void) {
    int n = 4;
    int a[] = {3, 1, 4, 6};
    int *out = calloc(3 + 1, sizeof *out);
    int count = sums(n, a, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
