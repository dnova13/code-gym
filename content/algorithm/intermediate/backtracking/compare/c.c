#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int pick(int start, int n, int k, char *picked, int size, char out[][32], int count) {
    if (size == k) {
        picked[size] = '\0';
        strcpy(out[count], picked);
        return count + 1;
    }
    for (int x = start; x <= n; x++) {
        picked[size] = (char)('0' + x); // 넣기. 다음 후보가 덮어쓰므로 빼지 않아도 된다
        count = pick(x + 1, n, k, picked, size + 1, out, count);
    }
    return count;
}

int combinations(int n, int k, char out[][32]) {
    char picked[32];
    return pick(1, n, k, picked, 0, out, 0);
}

int main(void) {
    int n = 4;
    int k = 2;
    char (*out)[32] = calloc(64 + 1, sizeof *out);
    int count = combinations(n, k, out);
    for (int i = 0; i < count; i++) printf("%s ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
