import java.util.*;

public class Main {
    static List<Integer> levelMax(int[][] tree) {
        // <solve> return List.of();
        List<Integer> best = new ArrayList<>();
        Queue<Integer> queue = new ArrayDeque<>(List.of(⟦0⟧));
        while (!queue.isEmpty()) {
            int top = 0;
            for (int left = ⟦queue.size()⟧; left > 0; left--) { // 한 층만큼만 꺼낸다
                int[] node = tree[queue.⟦poll()⟧];
                top = Math.max(top, node[0]);
                if (node[1] != -1) queue.⟦add(node[1])⟧;
                if (node[2] != -1) queue.add(node[2]);
            }
            best.add(⟦top⟧);
        }
        return best;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[][] tree = new int[n][3];
        for (int[] row : tree) {
            for (int i = 0; i < 3; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        var out = new StringJoiner(" ");
        for (var x : levelMax(tree)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
