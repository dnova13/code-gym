#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int by_char(const void *a, const void *b) {
    return *(const char *)a - *(const char *)b;
}

int by_word(const void *a, const void *b) {
    return strcmp(a, b);
}

int count_groups(int n, char words[][32]) {
    // <solve> return -1;
    for (int i = 0; i < n; i++) qsort(words[i], ⟦strlen(words[i])⟧, 1, by_char);
    qsort(words, (size_t)n, sizeof words[0], ⟦by_word⟧);
    int count = 1; // 정렬하면 같은 것끼리 모이므로 바뀌는 곳만 센다
    for (int i = 1; i < n; i++) {
        if (strcmp(words[i], ⟦words[i - 1]⟧) != 0) count++;
    }
    return count;
    // <end>
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    char (*words)[32] = calloc(n + 1, sizeof *words);
    for (int i = 0; i < n; i++) {
        if (scanf("%31s", words[i]) != 1) return 1;
    }
    printf("%d\n", count_groups(n, words));
    free(words);
    return 0;
}
