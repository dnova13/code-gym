import java.util.*;

public class Main {
    /** 무리의 대표를 찾는다 */
    static int find(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }

    static int joinCost(int n, int k, int[][] cables) {
        // <solve> return -1;
        int[] parent = new int[n + 1];
        for (int i = 0; i <= n; i++) parent[i] = i;
        Arrays.sort(cables, Comparator.⟦comparingInt⟧(c -> ⟦c[2]⟧)); // 싼 줄부터
        int groups = n, total = 0;
        for (int[] cable : cables) {
            if (⟦groups == k⟧) break; // 무리가 k개가 되면 멈춘다
            int a = find(parent, cable[0]), b = find(parent, cable[1]);
            if (⟦a == b⟧) continue; // 이미 이어졌다
            parent[a] = b;
            total += cable[2];
            ⟦groups--⟧;
        }
        return total;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        int k = Integer.parseInt(in.nextToken());
        int[][] cables = new int[m][3];
        for (int[] row : cables) {
            for (int i = 0; i < 3; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(joinCost(n, k, cables));
    }
}
