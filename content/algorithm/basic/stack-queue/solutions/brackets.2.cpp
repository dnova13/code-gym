    // 여는 괄호를 쌓아 두고, 닫는 괄호가 오면 짝인지 본다
    std::stack<char> stack;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') {
            stack.push(c);
            continue;
        }
        char open = c == ')' ? '(' : c == ']' ? '[' : '{';
        if (stack.empty() || stack.top() != open) return false;
        stack.pop();
    }
    return stack.empty();
