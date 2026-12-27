#include <stdio.h>
#include <stdlib.h>

void days_to_wait(int n, const int *temps, int *out) {
    // <solve> for (int i = 0; i < n; i++) out[i] = -1;
    int *open = calloc(n, sizeof *open); // 아직 답을 못 찾은 날의 번호
    int top = 0;
    for (int i = 0; i < n; i++) {
        out[i] = 0;
        while (top > 0 && ⟦temps[open[top - 1]] < temps[i]⟧) {
            int day = open[⟦--top⟧];
            out[day] = ⟦i - day⟧;
        }
        open[top++] = ⟦i⟧;
    }
    free(open);
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *temps = calloc(n + 1, sizeof *temps);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &temps[i]) != 1) return 1;
    }
    int *out = calloc(n + 1, sizeof *out);
    days_to_wait(n, temps, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    free(temps);
    free(out);
    return 0;
}
