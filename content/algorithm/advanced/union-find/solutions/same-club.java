import java.util.*;

public class Main {
    // <solve> static List<Integer> sameClub(int n, int[][] events) {
    // <solve>     return List.of();
    // <solve> }
    static int find(int[] parent, int x) { // 모임의 대표
        while (⟦parent[x] != x⟧) {
            parent[x] = ⟦parent[parent[x]]⟧;
            x = parent[x];
        }
        return x;
    }

    static List<Integer> sameClub(int n, int[][] events) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = ⟦i⟧;
        List<Integer> out = new ArrayList<>();
        for (int[] event : events) {
            int a = find(parent, event[1]), b = find(parent, event[2]);
            if (event[0] == 0) ⟦parent[a] = b⟧;
            else out.add(⟦a == b⟧ ? 1 : 0);
        }
        return out;
    }
    // <end>

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int q = Integer.parseInt(in.nextToken());
        int[][] events = new int[q][3];
        for (int[] row : events) {
            for (int i = 0; i < 3; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        var out = new StringJoiner("\n");
        for (var x : sameClub(n, events)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
