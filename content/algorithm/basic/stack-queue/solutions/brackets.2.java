        // 여는 괄호를 쌓아 두고, 닫는 괄호가 오면 짝인지 본다
        Map<Character, Character> pair = Map.of(')', '(', ']', '[', '}', '{');
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (!pair.containsKey(c)) stack.push(c);
            else if (stack.isEmpty() || !stack.pop().equals(pair.get(c))) return false;
        }
        return stack.isEmpty();
