import java.util.*;

public class Main {
    record Item(int cost, int at) {}

    static List<Integer> distances(int n, int[][] roads) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i < n; i++) near.add(new ArrayList<>());
        for (int[] road : roads) near.get(road[0]).add(new int[]{road[1], road[2]});
        Integer[] dist = new Integer[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        PriorityQueue<Item> queue = new PriorityQueue<>(Comparator.comparingInt(Item::cost)); // 비용이 작은 것부터
        dist[0] = 0;
        queue.add(new Item(0, 0));
        while (!queue.isEmpty()) {
            Item now = queue.poll();
            if (now.cost() > dist[now.at()]) continue; // 낡은 것은 버린다
            for (int[] next : near.get(now.at())) {
                int cost = now.cost() + next[1];
                if (cost >= dist[next[0]]) continue;
                dist[next[0]] = cost;
                queue.add(new Item(cost, next[0]));
            }
        }
        return List.of(dist);
    }

    public static void main(String[] args) {
        System.out.println(distances(4, new int[][]{{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 5}}));
    }
}
