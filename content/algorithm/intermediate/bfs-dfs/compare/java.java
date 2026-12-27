import java.util.*;

public class Main {
    static List<Integer> visitOrder(int n, int[][] edges) {
        List<List<Integer>> near = new ArrayList<>(); // 점마다 이웃 목록
        for (int i = 0; i < n; i++) near.add(new ArrayList<>());
        for (int[] e : edges) {
            near.get(e[0]).add(e[1]);
            near.get(e[1]).add(e[0]);
        }
        boolean[] seen = new boolean[n];
        Queue<Integer> queue = new ArrayDeque<>(List.of(0));
        List<Integer> order = new ArrayList<>();
        seen[0] = true;
        while (!queue.isEmpty()) {
            int at = queue.poll();
            order.add(at);
            for (int to : near.get(at)) {
                if (seen[to]) continue;
                seen[to] = true; // 넣을 때 표시한다
                queue.add(to);
            }
        }
        return order;
    }

    public static void main(String[] args) {
        System.out.println(visitOrder(5, new int[][]{{0, 1}, {0, 2}, {1, 3}, {2, 4}}));
    }
}
