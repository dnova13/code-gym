import java.util.*;

public class Main {
    static int[] failTable(String s) {
        int[] fail = new int[s.length()];
        int k = 0; // 지금 앞부분과 같은 글자 수
        for (int i = 1; i < s.length(); i++) {
            while (k > 0 && s.charAt(i) != s.charAt(k)) k = fail[k - 1]; // 어긋나면 처음이 아니라 여기부터 다시 맞춘다
            if (s.charAt(i) == s.charAt(k)) k++;
            fail[i] = k; // s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
        }
        return fail;
    }

    public static void main(String[] args) {
        String s = "abcabda";
        var out = new StringJoiner(" ");
        for (int x : failTable(s)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
