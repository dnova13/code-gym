#include <stdio.h>
#include <stdlib.h>

void insertion_sort(int n, int *a, int *out) {
    for (int i = 0; i < n; i++) {
        int x = a[i], j = i - 1; // x: 끼울 값
        while (j >= 0 && out[j] > x) { // 큰 것들을 뒤로 민다
            out[j + 1] = out[j];
            j--;
        }
        out[j + 1] = x;
    }
}

int main(void) {
    int n = 4;
    int a[] = {5, 2, 8, 1};
    int *out = calloc(n + 1, sizeof *out);
    insertion_sort(n, a, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
