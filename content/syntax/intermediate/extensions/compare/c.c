#include <ctype.h>
#include <stdio.h>

typedef int (*Op)(int, int);

int add(int a, int b) { return a + b; }
int multiply(int a, int b) { return a * b; }

// 함수를 받아 앞뒤에 일을 더한다
int logged(const char *name, Op op, int a, int b) {
    printf("%s 시작\n", name);
    int result = op(a, b);
    printf("%s 끝: %d\n", name, result);
    return result;
}

// 타입에 함수를 붙일 수 없어서 첫 인자로 받는다
void shout(char *text) {
    for (; *text; text++) *text = (char)toupper((unsigned char)*text);
}

int main(void) {
    logged("더하기", add, 1, 2);
    logged("곱하기", multiply, 3, 4);

    char text[] = "hi";
    shout(text);
    printf("%s!\n", text);
    return 0;
}
