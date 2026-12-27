import java.util.*;

public class Main {
    static int longestStreak(int[] days) {
        // <solve> return -1;
        Set<Integer> set = new HashSet<>();
        for (int day : days) set.add(day);
        int best = 0;
        for (int day : set) {
            if (set.contains(⟦day - 1⟧)) continue; // 시작하는 날에서만 센다
            int end = day;
            while (set.contains(⟦end + 1⟧)) end++;
            best = Math.max(best, ⟦end - day + 1⟧);
        }
        return best;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] days = new int[n];
        for (int i = 0; i < n; i++) days[i] = Integer.parseInt(in.nextToken());
        System.out.println(longestStreak(days));
    }
}
