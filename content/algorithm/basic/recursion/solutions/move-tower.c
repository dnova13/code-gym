#include <stdio.h>
#include <stdlib.h>

// <solve> int move_tower(int n, char out[][32]) {
// <solve>     return 0;
// <solve> }
int move(int count, int from, int to, char out[][32], int size) {
    if (count == ⟦0⟧) return size;
    int rest = ⟦6 - from - to⟧; // 남는 막대
    size = move(count - 1, from, ⟦rest⟧, out, size);
    sprintf(out[size++], "%d>%d", from, to);
    return move(count - 1, ⟦rest⟧, to, out, size);
}

int move_tower(int n, char out[][32]) {
    return move(n, 1, 3, out, 0);
}
// <end>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    char (*out)[32] = calloc(1 << n + 1, sizeof *out);
    int count = move_tower(n, out);
    for (int i = 0; i < count; i++) printf("%s\n", out[i]);
    free(out);
    return 0;
}
