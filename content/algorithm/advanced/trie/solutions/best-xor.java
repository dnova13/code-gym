import java.util.*;

public class Main {
    static int bestXor(int[] a) {
        // <solve> return -1;
        int[][] next = new int[30 * a.length + 1][2]; // next[노드][비트]: 아래 노드의 번호. 0은 없음
        int size = 1, best = 0;
        for (int x : a) {
            int node = 0;
            for (int bit = ⟦29⟧; bit >= 0; bit--) { // 넣기
                int mine = x >> bit & 1;
                if (next[node][mine] == 0) next[node][mine] = ⟦size++⟧;
                node = next[node][mine];
            }
            node = 0;
            int value = 0;
            for (int bit = 29; bit >= 0; bit--) { // 다른 비트 쪽으로 내려가기
                int mine = x >> bit & 1, other = next[node][⟦1 - mine⟧];
                if (other != 0) value |= ⟦1 << bit⟧;
                node = other != 0 ? other : ⟦next[node][mine]⟧;
            }
            best = Math.max(best, value);
        }
        return best;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(in.nextToken());
        System.out.println(bestXor(a));
    }
}
