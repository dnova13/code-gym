#include <stdio.h>

// 클래스가 없어서 구조체와 함수를 따로 만든다. 이름을 맞춰 한 묶음임을 알린다
typedef struct {
    char owner[20];
    int balance;
} Account;

Account account_new(const char *owner, int balance) {
    Account a = {.balance = balance};
    snprintf(a.owner, sizeof a.owner, "%s", owner);
    return a;
}

void account_deposit(Account *a, int amount) { // 바꾸려면 주소로 받는다
    a->balance += amount;                      // (*a).balance와 같다
}

void account_print(const Account *a) {
    printf("%s: %d\n", a->owner, a->balance);
}

int main(void) {
    Account a = account_new("kim", 100);
    account_deposit(&a, 50);
    account_print(&a);
    return 0;
}
