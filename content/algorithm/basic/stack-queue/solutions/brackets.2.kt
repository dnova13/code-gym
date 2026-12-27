    // 여는 괄호를 쌓아 두고, 닫는 괄호가 오면 짝인지 본다
    val pair = mapOf(')' to '(', ']' to '[', '}' to '{')
    val stack = ArrayDeque<Char>()
    for (c in s) {
        if (c !in pair) stack.addLast(c)
        else if (stack.removeLastOrNull() != pair[c]) return false
    }
    return stack.isEmpty()
