import java.util.*;

public class Main {
    static List<Integer> smallestOrder(int n, int[][] rules) {
        // <solve> return List.of();
        List<List<Integer>> waiting = new ArrayList<>();
        for (int i = 0; i < n; i++) waiting.add(new ArrayList<>());
        int[] left = new int[n];
        for (int[] rule : rules) {
            waiting.get(rule[0]).add(rule[1]);
            ⟦left[rule[1]]++⟧;
        }
        PriorityQueue<Integer> ready = new ⟦PriorityQueue⟧<>(); // 항상 가장 작은 번호가 나온다
        for (int i = 0; i < n; i++) if (left[i] == 0) ready.add(i);
        List<Integer> order = new ArrayList<>();
        while (!ready.isEmpty()) {
            int at = ⟦ready.poll()⟧;
            order.add(at);
            for (int b : waiting.get(at)) if (⟦--left[b] == 0⟧) ready.add(b);
        }
        return ⟦order.size() == n⟧ ? order : List.of(-1);
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        int[][] rules = new int[m][2];
        for (int[] row : rules) {
            for (int i = 0; i < 2; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        var out = new StringJoiner(" ");
        for (var x : smallestOrder(n, rules)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
