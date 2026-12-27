  // 여는 괄호를 쌓아 두고, 닫는 괄호가 오면 짝인지 본다
  const pair: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const stack: string[] = [];
  for (const c of s) {
    if (!(c in pair)) stack.push(c);
    else if (stack.pop() !== pair[c]) return false;
  }
  return stack.length === 0;
