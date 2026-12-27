#include <stdio.h>
#include <stdlib.h>

// 클로저가 없어서, 함수와 함께 쓸 값을 구조체로 묶는다
typedef struct {
    int (*call)(void *data, int arg);
    void *data;
} Closure;

typedef struct { int percent; } Discount;

int discount_call(void *data, int price) {
    const Discount *d = data;
    return price * (100 - d->percent) / 100;
}

// 표준 함수도 값을 함께 넘기는 자리를 둔다. qsort에는 없어서 전역 변수를 쓰기도 한다
void each(const int *nums, int count, void (*f)(int, void *), void *data) {
    for (int i = 0; i < count; i++) f(nums[i], data);
}

void add_to(int n, void *data) { *(int *)data += n; }

int main(void) {
    Discount ten = {10};
    Closure sale = {discount_call, &ten};
    printf("%d %d\n", sale.call(sale.data, 1000), sale.call(sale.data, 500));

    int nums[] = {1, 2, 3}, sum = 0;
    each(nums, 3, add_to, &sum); // sum의 주소를 함께 넘긴다
    printf("%d\n", sum);
    return 0;
}
