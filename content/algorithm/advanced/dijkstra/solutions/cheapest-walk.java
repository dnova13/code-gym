import java.util.*;

public class Main {
    static int cheapestWalk(int h, int w, int[][] g) {
        // <solve> return -1;
        int[] dist = new int[h * w];
        Arrays.fill(dist, Integer.MAX_VALUE);
        PriorityQueue<int[]> queue = new PriorityQueue<>(Comparator.comparingInt(item -> item[0])); // {비용, 칸}
        dist[0] = ⟦g[0][0]⟧;
        queue.add(new int[]{dist[0], 0});
        int[][] ways = {{0, 1}, {1, 0}, {0, -1}, {-1, 0}};
        while (!queue.isEmpty()) {
            int[] now = queue.poll();
            int cost = now[0], at = now[1];
            if (⟦cost > dist[at]⟧) continue;
            for (int[] way : ways) {
                int y = at / w + way[0], x = at % w + way[1];
                if (y < 0 || y >= h || x < 0 || x >= w) continue;
                int to = ⟦y * w + x⟧, next = ⟦cost + g[y][x]⟧;
                if (next < dist[to]) {
                    dist[to] = next;
                    queue.add(new int[]{⟦next, to⟧});
                }
            }
        }
        return dist[h * w - 1];
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int h = Integer.parseInt(in.nextToken());
        int w = Integer.parseInt(in.nextToken());
        int[][] g = new int[h][w];
        for (int[] row : g) {
            for (int i = 0; i < w; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(cheapestWalk(h, w, g));
    }
}
