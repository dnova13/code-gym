import java.util.*;

public class Main {
    static int[] deliveryTimes(int n, int[][] roads) {
        // <solve> return new int[0];
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i < n; i++) near.add(new ArrayList<>());
        for (int[] road : roads) {
            near.get(road[0]).add(new int[]{road[1], road[2]});
            near.get(road[1]).add(new int[]{⟦road[0]⟧, road[2]});
        }
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        PriorityQueue<int[]> queue = new PriorityQueue<>(Comparator.comparingInt(item -> ⟦item[0]⟧)); // {시간, 마을}
        dist[0] = 0;
        queue.add(new int[]{0, 0});
        while (!queue.isEmpty()) {
            int[] now = queue.⟦poll()⟧;
            int time = now[0], at = now[1];
            if (⟦time > dist[at]⟧) continue; // 낡은 것은 버린다
            for (int[] next : near.get(at)) {
                int to = next[0];
                if (⟦time + next[1] < dist[to]⟧) {
                    dist[to] = time + next[1];
                    queue.add(new int[]{⟦dist[to], to⟧});
                }
            }
        }
        for (int i = 0; i < n; i++) if (dist[i] == Integer.MAX_VALUE) dist[i] = -1;
        return dist;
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
        var out = new StringJoiner(" ");
        for (var x : deliveryTimes(n, roads)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
