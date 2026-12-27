#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

static int next[64][26]; // next[노드][글자]: 아래 노드의 번호. 0은 없음
static bool end[64]; // 단어가 여기서 끝나나

int has_words(int n, char words[][32], int m, char asked[][32], int *out) {
    int size = 1; // 0번이 맨 위
    for (int i = 0; i < n; i++) { // 넣기: 없으면 만들며 내려간다
        int node = 0;
        for (const char *c = words[i]; *c != '\0'; c++) {
            int *child = &next[node][*c - 'a'];
            if (*child == 0) *child = size++;
            node = *child;
        }
        end[node] = true;
    }
    for (int i = 0; i < m; i++) { // 찾기: 만들지 않고 내려간다
        int node = 0;
        const char *c = asked[i];
        while (*c != '\0' && next[node][*c - 'a'] != 0) node = next[node][*c++ - 'a'];
        out[i] = *c == '\0' && end[node];
    }
    return m;
}

int main(void) {
    int n = 3;
    char words[][32] = {"to", "tea", "ten"};
    int m = 3;
    char asked[][32] = {"tea", "te", "tent"};
    int *out = calloc(m + 1, sizeof *out);
    int count = has_words(n, words, m, asked, out);
    for (int i = 0; i < count; i++) printf("%d ", out[i]);
    printf("\n");
    free(out);
    return 0;
}
