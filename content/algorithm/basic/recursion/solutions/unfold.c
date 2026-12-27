#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// <solve> void unfold(const char *s, char *out) {
// <solve>     out[0] = '\0';
// <solve> }
/* 읽은 글자를 out의 length부터 적고, 새 길이를 돌려준다. *at은 모든 호출이 함께 쓰는 위치 */
int read(const char *s, int *at, char *out, int length) {
    int count = 0;
    while (s[*at] != '\0' && s[*at] != ⟦']'⟧) {
        char c = s[(*at)++];
        if (c >= '0' && c <= '9') count = ⟦count * 10⟧ + (c - '0');
        else if (c == '[') {
            int start = length;
            length = ⟦read(s, at, out, length)⟧;
            int size = length - start;
            for (int i = 1; i < count; i++, length += size) memcpy(out + length, out + start, size);
            (*at)++; // 닫는 괄호를 건너뛴다
            count = ⟦0⟧;
        } else out[length++] = c;
    }
    return length;
}

void unfold(const char *s, char *out) {
    int at = 0;
    out[read(s, &at, out, 0)] = '\0';
}
// <end>

int main(void) {
    static char s[100001];
    if (scanf("%100000s", s) != 1) return 1;
    char *out = calloc(100000 + 1, 1);
    unfold(s, out);
    printf("%s\n", out);
    free(out);
    return 0;
}
