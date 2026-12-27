import java.util.*;

public class Main {
    static int shortestSpan(int target, int[] a) {
        // <solve> return -1;
        int l = 0, sum = 0, best = Integer.MAX_VALUE;
        for (int r = 0; r < a.length; r++) {
            sum += ⟦a[r]⟧;
            while (⟦sum >= target⟧) {
                best = Math.min(best, ⟦r - l + 1⟧);
                sum -= ⟦a[l++]⟧;
            }
        }
        return best == Integer.MAX_VALUE ? 0 : best;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int target = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        System.out.println(shortestSpan(target, a));
    }
}
