#include <stdio.h>
#include <stdlib.h>

// ---- account.h: 이름만 알려준다. 안쪽은 볼 수 없다
typedef struct Account Account;
Account *account_new(void);
void account_deposit(Account *a, int amount);
int account_balance(const Account *a);
void account_free(Account *a);

// ---- main.c
void run(void) {
    Account *a = account_new();
    if (a == NULL) return;
    account_deposit(a, 100);
    // a->balance = 0;  // 여기서는 안쪽을 몰라서 컴파일 에러
    printf("%d\n", account_balance(a));
    account_free(a);
}

// ---- account.c: 진짜 모양은 여기에만
struct Account { int balance; };

static int clamp(int amount) { return amount < 0 ? 0 : amount; } // static: 이 파일에서만

Account *account_new(void) { return calloc(1, sizeof(Account)); }
void account_deposit(Account *a, int amount) { a->balance += clamp(amount); }
int account_balance(const Account *a) { return a->balance; }
void account_free(Account *a) { free(a); }

int main(void) {
    run();
    return 0;
}
