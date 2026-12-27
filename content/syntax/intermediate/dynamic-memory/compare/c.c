#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { // 커지는 배열
    int *data;
    size_t size, capacity;
} List;

int list_push(List *l, int value) { // 실패하면 0
    if (l->size == l->capacity) {
        size_t capacity = l->capacity ? l->capacity * 2 : 2;
        int *grown = realloc(l->data, capacity * sizeof *grown);
        if (grown == NULL) return 0; // 원래 것은 그대로 남아 있다
        l->data = grown;
        l->capacity = capacity;
    }
    l->data[l->size++] = value;
    return 1;
}

char *copy(const char *s) { // 부른 쪽이 free해야 한다
    char *result = malloc(strlen(s) + 1); // 끝의 0까지
    if (result) strcpy(result, s);
    return result;
}

int main(void) {
    List l = {0};
    for (int i = 1; i <= 5; i++) {
        if (!list_push(&l, i * 10)) return 1;
    }
    printf("%d %zu %zu\n", l.data[4], l.size, l.capacity);
    free(l.data);

    char *text = copy("안녕");
    if (text == NULL) return 1;
    printf("%s\n", text);
    free(text);
    return 0;
}
