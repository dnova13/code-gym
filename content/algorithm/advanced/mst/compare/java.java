import java.util.*;

public class Main {
    static int find(int[] parent, int x) {
        return parent[x] == x ? x : (parent[x] = find(parent, parent[x]));
    }

    static int cheapest(int n, int[][] edges) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int[][] sorted = edges.clone();
        Arrays.sort(sorted, Comparator.comparingInt(e -> e[2])); // 싼 선부터
        int total = 0;
        for (int[] e : sorted) {
            int a = find(parent, e[0]), b = find(parent, e[1]);
            if (a == b) continue; // 고리가 생긴다
            parent[a] = b;
            total += e[2];
        }
        return total;
    }

    public static void main(String[] args) {
        System.out.println(cheapest(4, new int[][]{{0, 1, 3}, {0, 2, 2}, {1, 2, 1}, {2, 3, 4}}));
    }
}
