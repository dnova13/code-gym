import java.util.*;

public class Main {
    static List<Integer> order(int n, int[][] rules) {
        List<List<Integer>> waiting = new ArrayList<>(); // 그것을 기다리는 일들
        for (int i = 0; i < n; i++) waiting.add(new ArrayList<>());
        int[] left = new int[n]; // 앞에 남은 일의 수
        for (int[] rule : rules) {
            waiting.get(rule[0]).add(rule[1]);
            left[rule[1]]++;
        }
        Queue<Integer> queue = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (left[i] == 0) queue.add(i);
        List<Integer> order = new ArrayList<>();
        while (!queue.isEmpty()) {
            int at = queue.poll();
            order.add(at);
            for (int next : waiting.get(at)) if (--left[next] == 0) queue.add(next);
        }
        return order; // n개보다 적으면 고리가 있다
    }

    public static void main(String[] args) {
        System.out.println(order(4, new int[][]{{0, 1}, {0, 2}, {1, 3}, {2, 3}}));
    }
}
