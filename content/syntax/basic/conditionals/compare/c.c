#include <stdio.h>

int main(void) {
    int score = 85;
    if (score >= 90) {
        printf("A\n");
    } else if (score >= 80) {
        printf("B\n");
    } else {
        printf("C\n");
    }

    char op = '+';
    switch (op) { // 정수와 글자만 쓸 수 있다
        case '+':
            printf("더하기\n");
            break; // 없으면 아래까지 실행된다
        case '-':
            printf("빼기\n");
            break;
        default:
            printf("모름\n");
    }
    return 0;
}
