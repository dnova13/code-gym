import java.util.*;

public class Main {
    static List<Integer> sameEnds(String s) {
        // <solve> return List.of();
        int[] fail = new int[s.length()]; // fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
        for (int i = 1, k = 0; i < s.length(); i++) {
            while (k > 0 && s.charAt(i) != s.charAt(k)) k = ⟦fail[k - 1]⟧;
            if (s.charAt(i) == s.charAt(k)) k++;
            fail[i] = k;
        }
        List<Integer> sizes = new ArrayList<>();
        for (int size = ⟦s.length()⟧; ⟦size > 0⟧; size = ⟦fail[size - 1]⟧) { // 가장 긴 것 안에서 다시 가장 긴 것
            sizes.add(size);
        }
        return sizes;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        String s = in.nextToken();
        var out = new StringJoiner(" ");
        for (int x : sameEnds(s)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
