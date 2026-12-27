#include <stdbool.h>
#include <stdio.h>

bool is_valid(const char *s) {
    // <solve> return false;
    static char waiting[100001]; // 기다리는 닫는 괄호
    int top = 0;
    for (; *s; s++) {
        if (*s == '(') waiting[⟦top++⟧] = ')';
        else if (*s == '[') waiting[top++] = ']';
        else if (*s == '{') waiting[top++] = '}';
        else if (top == 0 || waiting[⟦--top⟧] != *s) return false;
    }
    return top == ⟦0⟧;
    // <end>
}

int main(void) {
    static char s[100001];
    if (scanf("%100000s", s) != 1) return 1;
    printf("%s\n", is_valid(s) ? "yes" : "no");
    return 0;
}
