#include <stdio.h>
#include <stdlib.h>

void recent_visits(int n, int span, const int *times, int *out) {
    // <solve> for (int i = 0; i < n; i++) out[i] = -1;
    int head = 0; // times가 곧 큐이고, head가 맨 앞이다
    for (int i = 0; i < n; i++) {
        while (times[head] < ⟦times[i] - span⟧) ⟦head++⟧;
        out[i] = ⟦i - head + 1⟧;
    }
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int span;
    if (scanf("%d", &span) != 1) return 1;
    int *times = calloc(n + 1, sizeof *times);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &times[i]) != 1) return 1;
    }
    int *out = calloc(n + 1, sizeof *out);
    recent_visits(n, span, times, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    free(times);
    free(out);
    return 0;
}
