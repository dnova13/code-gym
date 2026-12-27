import java.util.*;

public class Main {
    // <solve> static int firstExtra(int n, int[][] cables) {
    // <solve>     return -1;
    // <solve> }
    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = ⟦parent[parent[x]]⟧;
            x = parent[x];
        }
        return ⟦x⟧;
    }

    static int firstExtra(int n, int[][] cables) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        for (int i = 0; i < cables.length; i++) {
            int a = find(parent, cables[i][0]), b = ⟦find(parent, cables[i][1])⟧;
            if (⟦a == b⟧) return ⟦i + 1⟧; // 이미 이어져 있다
            ⟦parent[a] = b⟧;
        }
        return 0;
    }
    // <end>

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        int[][] cables = new int[m][2];
        for (int[] row : cables) {
            for (int i = 0; i < 2; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(firstExtra(n, cables));
    }
}
