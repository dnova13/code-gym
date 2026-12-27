#include <stdio.h>
#include <stdlib.h>

// <solve> int count_prefixes(int n, int q, char words[][32], char asked[][32], int *out) {
// <solve>     return 0;
// <solve> }
static int next[100001][26]; // next[노드][글자]: 아래 노드의 번호. 0은 없음
static int passed[100001]; // 여기를 지나간 단어의 수

int count_prefixes(int n, int q, char words[][32], char asked[][32], int *out) {
    int size = 1; // 0번이 맨 위
    for (int i = 0; i < n; i++) {
        int node = 0;
        for (const char *c = words[i]; *c != '\0'; c++) {
            int *child = &next[node][*c - 'a'];
            if (*child == 0) *child = ⟦size++⟧;
            node = ⟦*child⟧;
            ⟦passed[node]++⟧;
        }
    }
    for (int i = 0; i < q; i++) {
        int node = 0;
        const char *c = asked[i];
        while (*c != '\0' && ⟦next[node][*c - 'a'] != 0⟧) node = next[node][*c++ - 'a'];
        out[i] = *c == '\0' ? ⟦passed[node]⟧ : 0;
    }
    return q;
}
// <end>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int q;
    if (scanf("%d", &q) != 1) return 1;
    char (*words)[32] = calloc(n + 1, sizeof *words);
    for (int i = 0; i < n; i++) {
        if (scanf("%31s", words[i]) != 1) return 1;
    }
    char (*asked)[32] = calloc(q + 1, sizeof *asked);
    for (int i = 0; i < q; i++) {
        if (scanf("%31s", asked[i]) != 1) return 1;
    }
    int *out = calloc(q + 1, sizeof *out);
    int count = count_prefixes(n, q, words, asked, out);
    for (int i = 0; i < count; i++) printf("%d\n", out[i]);
    free(words);
    free(asked);
    free(out);
    return 0;
}
