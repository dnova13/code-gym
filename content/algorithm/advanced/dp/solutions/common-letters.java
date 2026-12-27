import java.util.*;

public class Main {
    static int commonLength(String a, String b) {
        // <solve> return -1;
        int[][] len = new int[a.length() + 1][b.length() + 1];
        for (int i = 1; i <= a.length(); i++) {
            for (int j = 1; j <= b.length(); j++) {
                len[i][j] = ⟦a.charAt(i - 1) == b.charAt(j - 1)⟧
                    ? ⟦len[i - 1][j - 1] + 1⟧
                    : Math.max(⟦len[i - 1][j]⟧, len[i][j - 1]);
            }
        }
        return ⟦len[a.length()][b.length()]⟧;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        String a = in.nextToken();
        String b = in.nextToken();
        System.out.println(commonLength(a, b));
    }
}
