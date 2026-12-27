import java.util.*;

public class Main {
    // <solve> static String unfold(String s) {
    // <solve>     return "";
    // <solve> }
    static int at = 0; // 모든 호출이 함께 쓰는 위치

    static String read(String s) {
        var out = new StringBuilder();
        int count = 0;
        while (at < s.length() && s.charAt(at) != ⟦']'⟧) {
            char c = s.charAt(at++);
            if (Character.isDigit(c)) count = ⟦count * 10⟧ + (c - '0');
            else if (c == '[') {
                out.append(⟦read(s)⟧.repeat(count));
                at++; // 닫는 괄호를 건너뛴다
                count = ⟦0⟧;
            } else out.append(c);
        }
        return out.toString();
    }

    static String unfold(String s) {
        return read(s);
    }
    // <end>

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        String s = in.nextToken();
        System.out.println(unfold(s));
    }
}
