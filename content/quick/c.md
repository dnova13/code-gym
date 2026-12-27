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

> 지금은 준비된 핵심 주제만 담았습니다. 주제가 늘어나면 이 요약도 함께 늘어납니다.
