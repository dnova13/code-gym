#include <stdio.h>
#include <string.h>

int common_length(const char *a, const char *b) {
    // <solve> return -1;
    static int len[1001][1001]; // 전역처럼 0으로 시작한다
    int n = (int)strlen(a), m = (int)strlen(b);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            if (⟦a[i - 1] == b[j - 1]⟧) len[i][j] = ⟦len[i - 1][j - 1] + 1⟧;
            else len[i][j] = len[i - 1][j] > len[i][j - 1] ? ⟦len[i - 1][j]⟧ : len[i][j - 1];
        }
    }
    return ⟦len[n][m]⟧;
    // <end>
}

int main(void) {
    static char a[100001];
    if (scanf("%100000s", a) != 1) return 1;
    static char b[100001];
    if (scanf("%100000s", b) != 1) return 1;
    printf("%d\n", common_length(a, b));
    return 0;
}
