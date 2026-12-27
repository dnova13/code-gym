import java.util.*;

public class Main {
    static boolean canSplit(int n, int[][] edges) {
        // <solve> return false;
        List<List<Integer>> near = new ArrayList<>();
        for (int i = 0; i < n; i++) near.add(new ArrayList<>());
        for (int[] e : edges) {
            near.get(e[0]).add(e[1]);
            near.get(e[1]).add(e[0]);
        }
        int[] team = new int[n]; // 0: 아직, 1과 -1: 두 팀
        for (int start = 0; start < n; start++) {
            if (team[start] != 0) continue;
            team[start] = 1;
            Queue<Integer> queue = new ArrayDeque<>(List.of(start));
            while (!queue.isEmpty()) {
                int at = queue.poll();
                for (int to : near.get(at)) {
                    if (⟦team[to] == team[at]⟧) return false;
                    if (team[to] == ⟦0⟧) {
                        team[to] = ⟦-team[at]⟧;
                        queue.add(to);
                    }
                }
            }
        }
        return ⟦true⟧;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        int[][] edges = new int[m][2];
        for (int[] row : edges) {
            for (int i = 0; i < 2; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(canSplit(n, edges) ? "yes" : "no");
    }
}
