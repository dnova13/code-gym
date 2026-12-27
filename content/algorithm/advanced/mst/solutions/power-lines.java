import java.util.*;

public class Main {
    // <solve> static int powerLines(int n, int[][] lines) {
    // <solve>     return -1;
    // <solve> }
    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    static int powerLines(int n, int[][] lines) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        Arrays.sort(lines, Comparator.comparingInt(line -> ⟦line[2]⟧)); // 싼 것부터
        int total = 0, picked = 0;
        for (int[] line : lines) {
            int a = find(parent, line[0]), b = find(parent, line[1]);
            if (⟦a == b⟧) continue; // 이미 이어져 있다
            ⟦parent[a] = b⟧;
            total += line[2];
            picked++;
        }
        return picked == ⟦n - 1⟧ ? total : -1;
    }
    // <end>

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        int[][] lines = new int[m][3];
        for (int[] row : lines) {
            for (int i = 0; i < 3; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(powerLines(n, lines));
    }
}
