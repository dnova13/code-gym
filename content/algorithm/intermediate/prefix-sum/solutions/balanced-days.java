import java.util.*;

public class Main {
    static int longestBalanced(int[] days) {
        // <solve> return -1;
        Map<Integer, Integer> first = new HashMap<>(); // 합이 처음 나온 자리
        first.put(⟦0, 0⟧);
        int sum = 0, best = 0;
        for (int i = 0; i < days.length; i++) {
            sum += days[i] == 1 ? 1 : ⟦-1⟧;
            first.⟦putIfAbsent⟧(sum, i + 1);
            best = Math.max(best, ⟦i + 1 - first.get(sum)⟧);
        }
        return best;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] days = new int[n];
        for (int i = 0; i < n; i++) days[i] = Integer.parseInt(in.nextToken());
        System.out.println(longestBalanced(days));
    }
}
