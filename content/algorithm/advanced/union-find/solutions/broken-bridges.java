import java.util.*;

public class Main {
    /** 무리의 대표를 찾는다. 지나간 길을 줄여 둔다 */
    static int find(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }

    static int[] groupsAfter(int n, int[][] bridges) {
        // <solve> return new int[0];
        int[] parent = new int[n + 1], answer = new int[bridges.length];
        for (int i = 0; i <= n; i++) parent[i] = i;
        int groups = ⟦n⟧; // 다리가 모두 끊긴 마지막 모습에서 시작한다
        for (int i = ⟦bridges.length - 1⟧; i >= 0; i--) {
            answer[i] = ⟦groups⟧; // i번까지 끊긴 모습
            int a = find(parent, bridges[i][0]), b = find(parent, bridges[i][1]);
            if (⟦a != b⟧) { // 시간을 거꾸로 돌리면 끊는 것이 잇는 것이 된다
                parent[a] = ⟦b⟧;
                groups--;
            }
        }
        return answer;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        int[][] bridges = new int[m][2];
        for (int[] row : bridges) {
            for (int i = 0; i < 2; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        var out = new StringJoiner(" ");
        for (int x : groupsAfter(n, bridges)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
