## 변수·문자열·흐름

```c run
#include <stdio.h>
#include <string.h>

#define MAX 10                            // 글자 그대로 바꿔 넣는다
enum { SIZE = 16 };

const char *grade(int score) {
    if (score >= 90) return "A";
    return score >= 70 ? "B" : "C";
}

int main(void) {
    const int fixed = 1;
    int count = 0;                        // 처음 값을 안 넣으면 쓰레기 값
    for (int i = 1; i <= 3; i++) count += i;
    switch (count) {
        case 6: puts("6"); break;         // break가 없으면 아래로 흐른다
        default: puts("그 밖");
    }
    char name[SIZE];                      // 문자열은 끝이 \0인 배열
    snprintf(name, sizeof name, "%s-%d", "kim", fixed);
    printf("%s %zu %d %s %d\n", name, strlen(name), strcmp(name, "kim-1") == 0, grade(85), MAX);
    return 0;
}
```

## 배열·구조체·포인터

```c run
#include <stdio.h>

typedef struct {                          // 클래스가 없다. 구조체 + 함수
    const char *owner;
    int balance;
} Account;

void deposit(Account *a, int amount) { a->balance += amount; }  // 고치려면 주소를 받는다

int sum(const int *nums, size_t n) {      // 배열을 넘기면 길이를 모른다
    int total = 0;
    for (size_t i = 0; i < n; i++) total += nums[i];
    return total;
}

int main(void) {
    int nums[] = {3, 1, 2};
    size_t n = sizeof nums / sizeof nums[0];
    int *p = &nums[0];                    // &는 주소, *는 그 자리의 값
    *p = 10;
    printf("%d %d\n", *(p + 1), sum(nums, n));

    Account account = {.owner = "민수"};   // 나머지는 0
    deposit(&account, 100);
    printf("%s: %d\n", account.owner, account.balance);
    return 0;
}
```

## NULL과 에러

```c run
#include <errno.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// 예외가 없다. 성공했는지를 돌려주고, 값은 포인터에 담는다
int divide(int a, int b, int *out) {
    if (b == 0) return -1;
    *out = a / b;
    return 0;
}

int main(void) {
    int result;
    if (divide(1, 0, &result) != 0) puts("0으로 나눌 수 없음");

    FILE *f = fopen("none.txt", "r");
    if (f == NULL) printf("%s\n", strerror(errno));  // NULL이면 실패
    else fclose(f);

    int *nums = malloc(3 * sizeof *nums);
    if (nums == NULL) return 1;
    nums[0] = 7;
    printf("%d\n", nums[0]);
    free(nums);                           // 빌린 것은 꼭 돌려준다
    return 0;
}
```

## 타입 변환과 익명 함수

```c run
#include <stdio.h>
#include <stdlib.h>

int add(int a, int b) { return a + b; }

int descending(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (y > x) - (y < x);
}

int main(void) {
    // 타입 변환: end로 실패를 확인한다
    char *end, s[16];
    long n = strtol("42", &end, 10);
    int ok = (*end == '\0');
    snprintf(s, sizeof s, "%ld", n);
    double avg = (double)7 / 2;          // 나누기 전에 바꾼다

    // 익명 함수가 없다. 함수 포인터로 넘긴다
    int (*op)(int, int) = add;           // 괄호가 꼭 필요하다
    int nums[] = {1, 3, 2};
    qsort(nums, 3, sizeof nums[0], descending);

    printf("%s %d %.1f %d %d\n", s, ok, avg, op(1, 2), nums[0]);
    return 0;
}
```
