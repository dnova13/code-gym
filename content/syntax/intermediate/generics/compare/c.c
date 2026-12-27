#include <stdio.h>
#include <string.h>

// 1) 매크로: 글자를 그대로 바꿔 넣는다. 괄호로 꼭 감싼다
#define MAX(a, b) ((a) > (b) ? (a) : (b))

// 2) _Generic: 타입에 따라 다른 함수를 고른다
static void print_int(int n) { printf("정수 %d\n", n); }
static void print_double(double n) { printf("소수 %.1f\n", n); }
#define PRINT(x) _Generic((x), int: print_int, double: print_double)(x)

// 3) void *: 아무 주소나 받고 크기를 함께 받는다
static void swap(void *a, void *b, size_t size) {
    char tmp[64];
    if (size > sizeof tmp) return;
    memcpy(tmp, a, size);
    memcpy(a, b, size);
    memcpy(b, tmp, size);
}

int main(void) {
    printf("%d %.1f\n", MAX(3, 9), MAX(1.5, 0.5));
    PRINT(3);
    PRINT(2.5);

    double x = 1.5, y = 2.5;
    swap(&x, &y, sizeof x);
    printf("%.1f %.1f\n", x, y);
    return 0;
}
