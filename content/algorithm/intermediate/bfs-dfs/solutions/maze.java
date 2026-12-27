import java.util.*;

public class Main {
    static int escape(int h, int w, int[][] g) {
        // <solve> return -1;
        int[] dist = new int[h * w];
        Arrays.fill(dist, ⟦-1⟧);
        Queue<Integer> queue = new ArrayDeque<>(List.of(0));
        dist[0] = 0;
        int[][] ways = {{0, 1}, {1, 0}, {0, -1}, {-1, 0}};
        while (!queue.isEmpty()) {
            int at = queue.⟦poll()⟧;
            for (int[] way : ways) {
                int y = at / w + way[0], x = at % w + way[1];
                if (y < 0 || y >= h || x < 0 || x >= w || ⟦g[y][x] == 1⟧) continue;
                int to = y * w + x;
                if (dist[to] != -1) continue;
                dist[to] = ⟦dist[at] + 1⟧;
                queue.⟦add(to)⟧;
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
        System.out.println(escape(h, w, g));
    }
}
