import java.util.*;

public class Main {
    static int uniqueRun(String s) {
        // <solve> return -1;
        int[] last = new int[128]; // 글자가 마지막으로 나온 자리 + 1
        int l = 0, best = 0;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            l = Math.⟦max⟧(l, last[c]);
            last[c] = ⟦r + 1⟧;
            best = Math.max(best, ⟦r - l + 1⟧);
        }
        return best;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        String s = in.nextToken();
        System.out.println(uniqueRun(s));
    }
}
