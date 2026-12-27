import java.util.*;

public class Main {
    static int[] rangeSums(int[] a, int[][] queries) {
        // <solve> return new int[0];
        int[] sums = new int[⟦a.length + 1⟧];
        for (int i = 0; i < a.length; i++) sums[i + 1] = ⟦sums[i] + a[i]⟧;
        int[] answers = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int l = queries[i][0], r = queries[i][1];
            answers[i] = ⟦sums[r] - sums[l - 1]⟧;
        }
        return answers;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int q = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        int[][] queries = new int[q][2];
        for (int[] row : queries) {
            for (int i = 0; i < 2; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        var out = new StringJoiner("\n");
        for (var x : rangeSums(a, queries)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
