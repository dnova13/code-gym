#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// <solve> int snack_sets(int n, int target, const int *prices, char out[][32]) {
// <solve>     return 0;
// <solve> }
/* text의 length까지가 지금까지 고른 것이다. 답을 적은 뒤 늘어난 수를 돌려준다 */
int pick(int n, const int *prices, int start, int left, char *text, int length, char out[][32], int count) {
    if (left == 0) {
        strcpy(out[count], text + 1); // 맨 앞의 +를 뺀다
        return count + 1;
    }
    for (int i = start; i < n && ⟦prices[i] <= left⟧; i++) { // 뒤는 더 비싸다
        int more = sprintf(text + length, "+%d", prices[i]);
        count = pick(n, prices, ⟦i⟧, ⟦left - prices[i]⟧, text, ⟦length + more⟧, out, count);
    }
    return count;
}

int snack_sets(int n, int target, const int *prices, char out[][32]) {
    char text[64];
    return pick(n, prices, 0, target, text, 0, out, 0);
}
// <end>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int target;
    if (scanf("%d", &target) != 1) return 1;
    int *prices = calloc(n + 1, sizeof *prices);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &prices[i]) != 1) return 1;
    }
    char (*out)[32] = calloc(10000 + 1, sizeof *out);
    int count = snack_sets(n, target, prices, out);
    for (int i = 0; i < count; i++) printf("%s\n", out[i]);
    free(prices);
    free(out);
    return 0;
}
