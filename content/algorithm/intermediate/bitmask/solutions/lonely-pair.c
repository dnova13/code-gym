#include <stdio.h>
#include <stdlib.h>

void lonely_pair(int n, const int *a, int *out) {
    // <solve> for (int i = 0; i < 2; i++) out[i] = -1;
    int mixed = 0;
    for (int i = 0; i < n; i++) mixed ⟦^=⟧ a[i]; // 두 번호의 XOR만 남는다
    int bit = ⟦mixed & -mixed⟧; // 두 번호가 다른 비트 하나
    int first = 0;
    for (int i = 0; i < n; i++) if (⟦a[i] & bit⟧) first ^= a[i];
    int second = ⟦mixed ^ first⟧;
    out[0] = first < second ? first : second;
    out[1] = first < second ? second : first;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *a = calloc(n + 1, sizeof *a);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) return 1;
    }
    int *out = calloc(2 + 1, sizeof *out);
    lonely_pair(n, a, out);
    for (int i = 0; i < 2; i++) printf("%d ", out[i]);
    printf("\n");
    free(a);
    free(out);
    return 0;
}
