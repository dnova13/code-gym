#include <stdio.h>
#include <stdlib.h>

int fewest_switches(int n, int m, char switches[][24]) {
    // <solve> return -1;
    int light[16], all = ⟦(1 << n) - 1⟧, best = -1; // all: n개가 모두 켜진 모습
    for (int i = 0; i < m; i++) light[i] = (int)strtol(switches[i], NULL, ⟦2⟧); // 2진수로 읽는다
    for (int pick = 0; pick < ⟦1 << m⟧; pick++) { // 누를 스위치를 고르는 모든 방법
        int on = 0, count = 0;
        for (int i = 0; i < m; i++) {
            if (⟦pick >> i & 1⟧) {
                on ⟦^=⟧ light[i]; // 켜진 것은 꺼지고 꺼진 것은 켜진다
                count++;
            }
        }
        if (on == all && (best < 0 || count < best)) best = count;
    }
    return best;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int m;
    if (scanf("%d", &m) != 1) return 1;
    char (*switches)[24] = calloc(m + 1, sizeof *switches);
    for (int i = 0; i < m; i++) {
        if (scanf("%23s", switches[i]) != 1) return 1;
    }
    printf("%d\n", fewest_switches(n, m, switches));
    free(switches);
    return 0;
}
