#include <stdio.h>
#include <stdlib.h>

int sort_scores(int n, const int *a, int *out) {
    // <solve> return 0;
    int count[101] = {0}; // count[점수]: 그 점수가 몇 번 나왔나
    for (int i = 0; i < n; i++) ⟦count[a[i]]++⟧;
    int size = 0;
    for (int score = 0; score <= ⟦100⟧; score++) {
        for (int k = 0; k < ⟦count[score]⟧; k++) out[size++] = ⟦score⟧;
    }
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
    int *out = calloc(n + 1, sizeof *out);
    int count = sort_scores(n, a, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(a);
    free(out);
    return 0;
}
