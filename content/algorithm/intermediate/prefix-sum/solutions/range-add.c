#include <stdio.h>
#include <stdlib.h>

int add_ranges(int n, int q, int gifts[][3], int *out) {
    // <solve> return 0;
    int *diff = calloc(n + 2, sizeof *diff); // diff[i]: 바로 앞 칸보다 얼마나 늘었나
    for (int i = 0; i < q; i++) {
        int left = gifts[i][0], right = gifts[i][1], value = gifts[i][2];
        diff[left] ⟦+=⟧ value;
        diff[⟦right + 1⟧] ⟦-=⟧ value; // 구간이 끝난 다음 칸에서 되돌린다
    }
    int sum = 0;
    for (int i = 1; i <= n; i++) {
        sum += ⟦diff[i]⟧;
        out[i - 1] = sum;
    }
    free(diff);
    return n;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int q;
    if (scanf("%d", &q) != 1) return 1;
    int (*gifts)[3] = calloc(q + 1, sizeof *gifts);
    for (int i = 0; i < q; i++) {
        for (int j = 0; j < 3; j++) {
            if (scanf("%d", &gifts[i][j]) != 1) return 1;
        }
    }
    int *out = calloc(n + 1, sizeof *out);
    int count = add_ranges(n, q, gifts, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(gifts);
    free(out);
    return 0;
}
