import java.util.*;

public class Main {
    static boolean hasRefundLoop(int n, int[][] roads) {
        // <solve> return false;
        final int far = Integer.MAX_VALUE;
        int[] dist = new int[n];
        Arrays.fill(dist, far);
        dist[0] = 0;
        for (int round = 0; round < ⟦n⟧; round++) { // n-1번이면 정해져야 한다. 한 번 더 해 본다
            boolean changed = false;
            for (int[] road : roads) {
                int from = road[0], to = road[1], cost = road[2];
                if (⟦dist[from] != far⟧ && ⟦dist[from] + cost < dist[to]⟧) {
                    dist[to] = dist[from] + cost;
                    changed = ⟦true⟧;
                }
            }
            if (!changed) return ⟦false⟧;
        }
        return true;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        int[][] roads = new int[m][3];
        for (int[] row : roads) {
            for (int i = 0; i < 3; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(hasRefundLoop(n, roads) ? "yes" : "no");
    }
}
