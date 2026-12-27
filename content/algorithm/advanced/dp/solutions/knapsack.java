import java.util.*;

public class Main {
    static int pack(int limit, int[][] items) {
        // <solve> return -1;
        int[] best = new int[limit + 1]; // best[w]: 무게 w까지 담을 때의 가장 큰 가치
        for (int[] item : items) {
            for (int w = ⟦limit⟧; w >= item[0]; ⟦w--⟧) { // 큰 쪽부터 채워야 한 번만 담는다
                best[w] = Math.max(⟦best[w]⟧, ⟦best[w - item[0]] + item[1]⟧);
            }
        }
        return best[⟦limit⟧];
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int limit = Integer.parseInt(in.nextToken());
        int[][] items = new int[n][2];
        for (int[] row : items) {
            for (int i = 0; i < 2; i++) row[i] = Integer.parseInt(in.nextToken());
        }
        System.out.println(pack(limit, items));
    }
}
