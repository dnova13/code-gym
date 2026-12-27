#include <stdio.h>
#include <stdlib.h>

int typing_cost(int n, char words[][16]) {
    // <solve> return -1;
    int (*next)[26] = calloc(n * 10 + 1, sizeof *next); // next[노드][글자]: 아래 노드의 번호. 0은 없음
    int *passed = calloc(n * 10 + 1, sizeof *passed); // 이 노드를 지나간 단어 수
    int size = 1, total = 0;
    for (int i = 0; i < n; i++) {
        int node = 0;
        for (const char *c = words[i]; *c != '\0'; c++) {
            int *child = &next[node][*c - 'a'];
            if (⟦*child == 0⟧) *child = size++;
            node = *child;
            ⟦passed[node]++⟧;
        }
    }
    for (int i = 0; i < n; i++) {
        int node = 0;
        for (const char *c = words[i]; *c != '\0'; c++) {
            node = ⟦next[node][*c - 'a']⟧;
            ⟦total++⟧;
            if (⟦passed[node] == 1⟧) break; // 여기서부터는 나 혼자다
        }
    }
    free(next);
    free(passed);
    return total;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    char (*words)[16] = calloc(n + 1, sizeof *words);
    for (int i = 0; i < n; i++) {
        if (scanf("%15s", words[i]) != 1) return 1;
    }
    printf("%d\n", typing_cost(n, words));
    free(words);
    return 0;
}
