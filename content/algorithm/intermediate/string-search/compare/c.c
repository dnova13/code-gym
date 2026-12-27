#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fail_table(const char *s, int *out) {
    int n = strlen(s), k = 0; // k: 지금 앞부분과 같은 글자 수
    out[0] = 0;
    for (int i = 1; i < n; i++) {
        while (k > 0 && s[i] != s[k]) k = out[k - 1]; // 어긋나면 처음이 아니라 여기부터 다시 맞춘다
        if (s[i] == s[k]) k++;
        out[i] = k; // s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
    }
    return n;
}

int main(void) {
    const char *s = "abcabda";
    int *out = calloc(32, sizeof *out);
    int count = fail_table(s, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
