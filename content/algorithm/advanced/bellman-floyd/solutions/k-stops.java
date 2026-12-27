import java.util.*;

public class Main {
    static int cheapestFlight(int n, int k, int[][] flights) {
        // <solve> return -1;
        final int far = 1_000_000_000;
        int[] dist = new int[n + 1];
        Arrays.fill(dist, far);
        dist[1] = 0;
        for (int round = 0; round <= ⟦k⟧; round++) { // 갈아타기 k번이면 비행기는 k+1번
            int[] before = dist.⟦clone()⟧; // 지난 바퀴의 값을 따로 둔다
            for (int[] f : flights) {
                dist[f[1]] = Math.min(dist[f[1]], ⟦before[f[0]] + f[2]⟧);
            }
        }
        return dist[n] >= far ? -1 : dist[n];
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        int k = Integer.parseInt(in.nextToken());
        int[][] flights = new int[m][3];
        for (int[] row : flights) {
            for (int i = 0; i < 3; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(cheapestFlight(n, k, flights));
    }
}
