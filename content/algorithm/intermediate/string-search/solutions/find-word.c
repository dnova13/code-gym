#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이 */
int *fail_table(const char *s) {
    int n = strlen(s), k = 0;
    int *fail = calloc(n + 1, sizeof *fail);
    for (int i = 1; i < n; i++) {
        while (k > 0 && s[i] != s[k]) k = fail[k - 1];
        if (s[i] == s[k]) k++;
        fail[i] = k;
    }
    return fail;
}

int count_word(const char *text, const char *word) {
    // <solve> return -1;
    int *fail = fail_table(word);
    int size = strlen(word), k = 0, count = 0; // k: 지금까지 맞은 글자 수
    for (const char *c = text; *c != '\0'; c++) {
        while (k > 0 && ⟦*c != word[k]⟧) k = ⟦fail[k - 1]⟧; // text는 되돌아가지 않고 word만 당긴다
        if (*c == word[k]) k++;
        if (⟦k == size⟧) {
            count++;
            k = ⟦fail[k - 1]⟧; // 겹쳐서 나오는 것도 찾으려고 이어 간다
        }
    }
    free(fail);
    return count;
    // <end>
}

int main(void) {
    char *text = malloc(200001);
    if (scanf("%200000s", text) != 1) return 1;
    char *word = malloc(200001);
    if (scanf("%200000s", word) != 1) return 1;
    printf("%d\n", count_word(text, word));
    free(text);
    free(word);
    return 0;
}
