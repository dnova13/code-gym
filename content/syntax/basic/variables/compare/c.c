#include <stdio.h>

#define MAX_RETRY 3          // 컴파일 전에 글자 그대로 바뀐다
enum { BUFFER_SIZE = 16 };   // 정수 상수로 많이 쓴다

int main(void) {
    const char *name = "kim";
    int count = 0;           // 지역 변수는 꼭 초기화한다
    count += 1;

    const double price = 9.5; // 다시 대입할 수 없다
    char buffer[BUFFER_SIZE] = "ok";

    printf("%s %d %.1f %s %d\n", name, count, price, buffer, MAX_RETRY);
    return 0;
}
