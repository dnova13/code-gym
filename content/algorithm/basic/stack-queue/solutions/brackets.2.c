    // 여는 괄호를 쌓아 두고, 닫는 괄호가 오면 짝인지 본다
    static char stack[100001];
    int top = 0;
    for (; *s; s++) {
        if (*s == '(' || *s == '[' || *s == '{') {
            stack[top++] = *s;
            continue;
        }
        char open = *s == ')' ? '(' : *s == ']' ? '[' : '{';
        if (top == 0 || stack[--top] != open) return false;
    }
    return top == 0;
