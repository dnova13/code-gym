import java.util.*;

public class Main {
    static int connectTowers(int[][] spots) {
        // <solve> return -1;
        int n = spots.length, total = 0;
        int[] cost = new int[n]; // 덩어리에서 그 탑까지의 가장 싼 선 하나
        boolean[] joined = new boolean[n];
        Arrays.fill(cost, Integer.MAX_VALUE);
        cost[0] = ⟦0⟧;
        for (int round = 0; round < n; round++) {
            int at = -1;
            for (int i = 0; i < n; i++) if (⟦!joined[i]⟧ && (at == -1 || cost[i] < cost[at])) at = i;
            joined[at] = ⟦true⟧;
            total += ⟦cost[at]⟧;
            for (int i = 0; i < n; i++) {
                int line = Math.abs(spots[at][0] - spots[i][0]) + Math.abs(spots[at][1] - spots[i][1]);
                cost[i] = Math.min(cost[i], ⟦line⟧); // 합이 아니라 선 하나
            }
        }
        return total;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[][] spots = new int[n][2];
        for (int[] row : spots) {
            for (int i = 0; i < 2; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(connectTowers(spots));
    }
}
