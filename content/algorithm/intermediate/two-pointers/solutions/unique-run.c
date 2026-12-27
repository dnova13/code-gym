#include <stdio.h>

int unique_run(const char *s) {
    // <solve> return -1;
    int last[128] = {0}; // 글자가 마지막으로 나온 자리 + 1
    int l = 0, best = 0;
    for (int r = 0; s[r] != '\0'; r++) {
        int c = s[r];
        if (last[c] ⟦> l⟧) l = last[c];
        last[c] = ⟦r + 1⟧;
        if (r - l + 1 > best) best = ⟦r - l + 1⟧;
    }
    return best;
    // <end>
}

int main(void) {
    static char s[100001];
    if (scanf("%100000s", s) != 1) return 1;
    printf("%d\n", unique_run(s));
    return 0;
}
