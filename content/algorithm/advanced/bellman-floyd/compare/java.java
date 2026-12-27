import java.util.*;

public class Main {
    static List<Integer> distances(int n, int[][] roads) {
        final int far = Integer.MAX_VALUE;
        Integer[] dist = new Integer[n];
        Arrays.fill(dist, far);
        dist[0] = 0;
        for (int round = 1; round < n; round++) { // 모든 길을 n-1번 되풀이해 본다
            for (int[] road : roads) {
                int from = road[0], to = road[1];
                if (dist[from] != far) dist[to] = Math.min(dist[to], dist[from] + road[2]);
            }
        }
        return List.of(dist);
    }

    public static void main(String[] args) {
        System.out.println(distances(4, new int[][]{{2, 3, 1}, {1, 2, -2}, {0, 1, 4}, {0, 2, 3}}));
    }
}
