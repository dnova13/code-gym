import java.util.*;

public class Main {
    static int shortestTour(int n, int[][] dist) {
        // <solve> return -1;
        final int full = 1 << n, far = 1_000_000_000;
        int[][] dp = new int[full][n]; // dp[들른 곳들][지금 있는 곳]: 가장 짧은 거리
        for (int[] row : dp) Arrays.fill(row, far);
        dp[⟦1⟧][0] = 0; // 0번 집에만 들렀다
        for (int seen = 1; seen < full; seen++) {
            for (int now = 0; now < n; now++) {
                if (dp[seen][now] == far) continue;
                for (int to = 0; to < n; to++) {
                    if (⟦(seen >> to & 1) == 1⟧) continue; // 이미 들렀다
                    int next = ⟦seen | 1 << to⟧;
                    dp[next][to] = Math.min(dp[next][to], dp[seen][now] + ⟦dist[now][to]⟧);
                }
            }
        }
        return Arrays.stream(dp[⟦full - 1⟧]).min().getAsInt();
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[][] dist = new int[n][n];
        for (int[] row : dist) {
            for (int i = 0; i < n; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(shortestTour(n, dist));
    }
}
