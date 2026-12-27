import java.util.*;

public class Main {
    static boolean isSearchTree(int[][] nodes) {
        // <solve> return false;
        var stack = new ArrayDeque<Integer>();
        long before = Long.MIN_VALUE; // 바로 앞에 본 값
        int now = 1;
        while (now != 0 || !stack.isEmpty()) {
            while (now != 0) { // 왼쪽 끝까지 내려가며 쌓는다
                stack.push(now);
                now = ⟦nodes[now - 1][1]⟧;
            }
            now = stack.pop();
            int value = nodes[now - 1][0];
            if (⟦value <= before⟧) return false; // 왼쪽 → 나 → 오른쪽 순서로 늘 커져야 한다
            before = ⟦value⟧;
            now = ⟦nodes[now - 1][2]⟧;
        }
        return true;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[][] nodes = new int[n][3];
        for (int[] row : nodes) {
            for (int i = 0; i < 3; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(isSearchTree(nodes) ? "yes" : "no");
    }
}
