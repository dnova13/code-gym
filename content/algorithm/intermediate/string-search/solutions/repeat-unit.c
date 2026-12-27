#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int unit_length(const char *s) {
    // <solve> return -1;
    int n = strlen(s), k = 0;
    int *fail = calloc(n + 1, sizeof *fail); // fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
    for (int i = 1; i < n; i++) {
        while (k > 0 && ⟦s[i] != s[k]⟧) k = ⟦fail[k - 1]⟧;
        if (s[i] == s[k]) k++;
        fail[i] = ⟦k⟧;
    }
    free(fail);
    int unit = ⟦n - k⟧; // 이만큼 밀면 자기 자신과 겹친다
    return ⟦n % unit⟧ == 0 ? unit : n; // 딱 나누어떨어져야 되풀이다
    // <end>
}

int main(void) {
    char *s = malloc(200001);
    if (scanf("%200000s", s) != 1) return 1;
    printf("%d\n", unit_length(s));
    free(s);
    return 0;
}
