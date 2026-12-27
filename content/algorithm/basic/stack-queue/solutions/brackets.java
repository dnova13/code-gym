import java.util.*;

public class Main {
    static boolean isValid(String s) {
        // <solve> return false;
        Deque<Character> waiting = new ArrayDeque<>(); // 기다리는 닫는 괄호
        for (char c : s.toCharArray()) {
            if (c == '(') waiting.⟦push⟧(⟦')'⟧);
            else if (c == '[') waiting.push(']');
            else if (c == '{') waiting.push('}');
            else if (waiting.isEmpty() || waiting.⟦pop()⟧ != c) return false;
        }
        return waiting.⟦isEmpty()⟧;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        String s = in.nextToken();
        System.out.println(isValid(s) ? "yes" : "no");
    }
}
