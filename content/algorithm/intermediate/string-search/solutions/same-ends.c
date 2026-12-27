#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int same_ends(const char *s, int *out) {
    // <solve> return 0;
    int n = strlen(s), k = 0, count = 0;
    int *fail = calloc(n + 1, sizeof *fail); // fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
    for (int i = 1; i < n; i++) {
        while (k > 0 && s[i] != s[k]) k = ⟦fail[k - 1]⟧;
        if (s[i] == s[k]) k++;
        fail[i] = k;
    }
    for (int size = ⟦n⟧; ⟦size > 0⟧; size = ⟦fail[size - 1]⟧) { // 가장 긴 것 안에서 다시 가장 긴 것
        out[count++] = size;
    }
    free(fail);
    return count;
    // <end>
}

int main(void) {
    char *s = malloc(200001);
    if (scanf("%200000s", s) != 1) return 1;
    int *out = calloc(200001, sizeof *out);
    int count = same_ends(s, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(s);
    free(out);
    return 0;
}
