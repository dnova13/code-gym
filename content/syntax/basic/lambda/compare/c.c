#include <stdio.h>
#include <stdlib.h>

// C에는 익명 함수가 없다. 일반 함수를 만들고 함수 포인터로 넘긴다
int add(int a, int b) { return a + b; }

int descending(const void *a, const void *b) {
    return *(const int *)b - *(const int *)a;
}

int main(void) {
    int (*op)(int, int) = add;   // 함수 포인터
    printf("%d\n", op(2, 3));

    int nums[] = {3, 1, 2};
    qsort(nums, 3, sizeof nums[0], descending);
    printf("%d %d %d\n", nums[0], nums[1], nums[2]);
    return 0;
}
