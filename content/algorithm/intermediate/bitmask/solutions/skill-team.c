#include <stdio.h>
#include <stdlib.h>

int smallest_team(int n, int s, const int *people) {
    // <solve> return -1;
    int all = ⟦(1 << s) - 1⟧, best = -1;
    for (int team = 0; team < ⟦1 << n⟧; team++) {
        int skills = 0;
        for (int i = 0; i < n; i++) {
            if (⟦team >> i & 1⟧) skills ⟦|=⟧ people[i];
        }
        int size = ⟦__builtin_popcount⟧((unsigned)team);
        if (skills == all && (best == -1 || size < best)) best = size;
    }
    return best;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int s;
    if (scanf("%d", &s) != 1) return 1;
    int *people = calloc(n + 1, sizeof *people);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &people[i]) != 1) return 1;
    }
    printf("%d\n", smallest_team(n, s, people));
    free(people);
    return 0;
}
