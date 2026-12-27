import java.util.*;

public class Main {
    // <solve> static int longestPath(int[][] tree) {
    // <solve>     return -1;
    // <solve> }
    static int best = 0;

    static int height(int[][] tree, int node) { // 아래로 가장 긴 길의 노드 수
        if (node == -1) return ⟦0⟧;
        int left = height(tree, tree[node][0]);
        int right = height(tree, tree[node][1]);
        best = Math.max(best, ⟦left + right⟧);
        return ⟦1 + Math.max(left, right)⟧;
    }

    static int longestPath(int[][] tree) {
        height(tree, 0);
        return ⟦best⟧;
    }
    // <end>

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[][] tree = new int[n][2];
        for (int[] row : tree) {
            for (int i = 0; i < 2; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(longestPath(tree));
    }
}
