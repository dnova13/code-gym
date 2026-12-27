    # 여는 괄호를 쌓아 두고, 닫는 괄호가 오면 짝인지 본다
    pair = {")": "(", "]": "[", "}": "{"}
    stack = []
    for c in s:
        if c not in pair:
            stack.append(c)
        elif not stack or stack.pop() != pair[c]:
            return False
    return len(stack) == 0
