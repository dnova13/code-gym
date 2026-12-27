#include <stdio.h>
#include <stdlib.h>

void compress(const char *s, char *out) {
    // <solve> out[0] = '\0';
    int length = 0;
    for (int i = 0; s[i] != '\0'; ) {
        int j = i;
        while (⟦s[j] == s[i]⟧) j++;
        out[length++] = s[i];
        if (⟦j - i⟧ > 1) length += sprintf(out + length, "%d", j - i);
        ⟦i = j⟧;
    }
    out[length] = '\0';
    // <end>
}

int main(void) {
    static char s[100001];
    if (scanf("%100000s", s) != 1) return 1;
    char *out = calloc(200000 + 1, 1);
    compress(s, out);
    printf("%s\n", out);
    free(out);
    return 0;
}
