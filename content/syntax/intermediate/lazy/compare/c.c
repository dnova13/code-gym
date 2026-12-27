#include <stdbool.h>
#include <stdio.h>

typedef struct { // 멈춘 곳의 상태를 직접 담는다
    int a, b;
} Fib;

bool fib_next(Fib *f, int *out) { // 다음 값이 있으면 참
    *out = f->a;
    int next = f->a + f->b;
    f->a = f->b;
    f->b = next;
    return true;
}

const char *config(void) { // 처음 부를 때 한 번만 계산한다
    static const char *value = NULL;
    if (value == NULL) {
        printf("설정 읽기\n");
        value = "운영";
    }
    return value;
}

int main(void) {
    printf("시작\n");
    const char *first = config();
    printf("%s %s\n", first, config());

    Fib f = {0, 1};
    int n;
    while (fib_next(&f, &n) && n <= 50) printf("%d ", n);
    printf("| %d\n", n);
    return 0;
}
