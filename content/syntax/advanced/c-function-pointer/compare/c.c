#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef int (*Op)(int, int); // 함수 포인터에 이름 붙이기

static int add(int a, int b) { return a + b; }
static int multiply(int a, int b) { return a * b; }

static const struct { const char *name; Op run; } commands[] = { // 이름과 함수의 표
    {"add", add},
    {"mul", multiply},
};

static Op find(const char *name) {
    for (size_t i = 0; i < sizeof commands / sizeof commands[0]; i++) {
        if (strcmp(commands[i].name, name) == 0) return commands[i].run;
    }
    return NULL;
}

static void each(const int *a, int n, void (*f)(int, void *), void *data) { // 콜백과 함께 쓸 값
    for (int i = 0; i < n; i++) f(a[i], data);
}

static void sum_up(int value, void *data) { *(int *)data += value; }

static int by_length(const void *a, const void *b) {
    size_t x = strlen(*(const char *const *)a), y = strlen(*(const char *const *)b);
    return (x > y) - (x < y);
}

int main(void) {
    Op op = find("mul");
    if (op) printf("%d\n", op(3, 4));
    printf("%s\n", find("없음") ? "있음" : "없음");

    int nums[] = {1, 2, 3}, total = 0;
    each(nums, 3, sum_up, &total);
    printf("%d\n", total);

    const char *words[] = {"banana", "fig", "apple"};
    qsort(words, 3, sizeof words[0], by_length);
    printf("%s %s %s\n", words[0], words[1], words[2]);
    return 0;
}
