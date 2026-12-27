#include <stdbool.h>
#include <stdio.h>

int first_repeat(int n, const int *a) {
    enum { SIZE = 16 }; // 2의 거듭제곱이면 나머지 대신 &를 쓸 수 있다
    int slots[SIZE] = {0};
    bool used[SIZE] = {false};
    for (int i = 0; i < n; i++) {
        int at = a[i] & (SIZE - 1);
        while (used[at] && slots[at] != a[i]) at = (at + 1) & (SIZE - 1); // 충돌하면 다음 자리
        if (used[at]) return a[i];
        used[at] = true;
        slots[at] = a[i];
    }
    return -1;
}

int main(void) {
    {
        int n = 5;
        int a[] = {3, 8, 5, 8, 3};
        printf("%d\n", first_repeat(n, a));
    }
    {
        int n = 3;
        int a[] = {1, 2, 3};
        printf("%d\n", first_repeat(n, a));
    }
    return 0;
}
