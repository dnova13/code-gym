#include <errno.h>
#include <stdio.h>
#include <string.h>

typedef enum { OK, BAD_AMOUNT, NOT_ENOUGH } Status;

// 성공했는지를 돌려주고, 결과는 주소로 받은 곳에 적는다
Status withdraw(int balance, int amount, int *left) {
    if (amount <= 0) return BAD_AMOUNT;
    if (amount > balance) return NOT_ENOUGH;
    *left = balance - amount;
    return OK;
}

int main(void) {
    int amounts[] = {30, 200, -1};
    for (int i = 0; i < 3; i++) {
        int left;
        switch (withdraw(100, amounts[i], &left)) {
            case OK: printf("%d\n", left); break;
            case BAD_AMOUNT: printf("잘못된 금액\n"); break;
            case NOT_ENOUGH: printf("잔액 부족\n"); break;
        }
    }

    FILE *f = fopen("없는파일.txt", "r"); // 표준 함수는 실패하면 NULL과 errno
    if (f == NULL) {
        printf("열기 실패: %s\n", strerror(errno));
        return 0;
    }
    fclose(f);
    return 0;
}
