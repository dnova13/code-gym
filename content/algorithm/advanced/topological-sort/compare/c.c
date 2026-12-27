#include <stdio.h>
#include <stdlib.h>

int order(int n, int m, int rules[][2], int *out) {
    int left[16] = {0}, count = 0; // left: 앞에 남은 일의 수
    for (int i = 0; i < m; i++) left[rules[i][1]]++;
    for (int i = 0; i < n; i++) if (left[i] == 0) out[count++] = i; // out을 큐로도 쓴다
    for (int head = 0; head < count; head++) {
        for (int i = 0; i < m; i++) { // 규칙이 적으면 매번 훑어도 된다
            if (rules[i][0] == out[head] && --left[rules[i][1]] == 0) out[count++] = rules[i][1];
        }
    }
    return count; // n개보다 적으면 고리가 있다
}

int main(void) {
    int n = 4;
    int m = 4;
    int rules[][2] = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
    int *out = calloc(n + 1, sizeof *out);
    int count = order(n, m, rules, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
