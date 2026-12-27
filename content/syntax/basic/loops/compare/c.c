#include <stdio.h>

int main(void) {
    for (int i = 0; i < 3; i++) printf("%d ", i);
    for (int i = 3; i >= 1; i--) printf("%d ", i);
    printf("\n");

    int nums[] = {10, 20, 30};
    int count = sizeof nums / sizeof nums[0]; // 배열의 칸 수
    int sum = 0;
    for (int i = 0; i < count; i++) sum += nums[i];
    printf("%d\n", sum);

    int n = 10;
    while (n > 1) n /= 2;
    printf("%d\n", n);

    int tries = 0;
    do { // 적어도 한 번은 실행한다
        tries++;
    } while (tries < 3);
    printf("%d\n", tries);
    return 0;
}
