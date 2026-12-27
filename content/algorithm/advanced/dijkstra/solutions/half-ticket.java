import java.util.*;

public class Main {
    static int cheapestTrip(int n, int[][] roads) {
        // <solve> return -1;
        List<List<int[]>> graph = new ArrayList<>(); // graph[도시]: {다음 도시, 값}
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
        for (int[] r : roads) {
            graph.get(r[0] - 1).add(new int[] {r[1] - 1, r[2]});
            graph.get(r[1] - 1).add(new int[] {r[0] - 1, r[2]});
        }
        int[][] dist = new int[n][2]; // dist[도시][할인권을 썼나]
        for (int[] row : dist) Arrays.fill(row, Integer.MAX_VALUE);
        dist[0][0] = 0;
        var heap = new PriorityQueue<int[]>(Comparator.⟦comparingInt⟧(x -> x[0])); // {거리, 도시, 썼나}
        heap.add(new int[] {0, 0, 0});
        while (!heap.isEmpty()) {
            int[] now = heap.poll();
            int d = now[0], city = now[1], used = now[2];
            if (d > dist[city][used]) continue; // 더 짧은 길로 이미 다녀갔다
            for (int[] r : graph.get(city)) {
                int to = r[0], keep = d + r[1], half = d + ⟦r[1] / 2⟧;
                if (keep < dist[to][⟦used⟧]) { // 할인권을 쓰지 않고 간다
                    dist[to][used] = keep;
                    heap.add(new int[] {keep, to, used});
                }
                if (⟦used == 0⟧ && half < dist[to][⟦1⟧]) { // 여기서 쓴다
                    dist[to][1] = half;
                    heap.add(new int[] {half, to, 1});
                }
            }
        }
        int best = Math.min(dist[n - 1][0], dist[n - 1][1]);
        return best == Integer.MAX_VALUE ? -1 : best;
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
        System.out.println(cheapestTrip(n, roads));
    }
}
