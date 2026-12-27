import java.util.*;

public class Main {
    static long countPairs(int target, int[] a) {
        // <solve> return -1;
        Map<Integer, Integer> seen = new HashMap<>();
        long count = 0;
        for (int x : a) {
            count += seen.⟦getOrDefault⟧(⟦target - x⟧, 0);
            seen.⟦merge⟧(x, 1, Integer::sum);
        }
        return count;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int target = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        System.out.println(countPairs(target, a));
    }
}
