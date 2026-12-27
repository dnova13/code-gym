import java.util.*;

public class Main {
    static int closestPair(int[] a) {
        // <solve> return -1;
        Arrays.⟦sort⟧(a);
        int l = 0, r = ⟦a.length - 1⟧, best = Integer.MAX_VALUE;
        while (l < r) {
            int sum = a[l] + a[r];
            best = Math.min(best, Math.abs(sum));
            if (⟦sum > 0⟧) r--;
            else l++;
        }
        return best;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        System.out.println(closestPair(a));
    }
}
