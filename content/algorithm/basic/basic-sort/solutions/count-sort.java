import java.util.*;

public class Main {
    static int[] sortScores(int[] a) {
        // <solve> return new int[0];
        int[] count = new int[⟦101⟧]; // count[점수]: 그 점수가 몇 번 나왔나
        for (int x : a) ⟦count[x]++⟧;
        int[] sorted = new int[a.length];
        int size = 0;
        for (int score = 0; score <= 100; score++) {
            for (int k = 0; k < ⟦count[score]⟧; k++) sorted[size++] = ⟦score⟧;
        }
        return sorted;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        var out = new StringJoiner(" ");
        for (int x : sortScores(a)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
