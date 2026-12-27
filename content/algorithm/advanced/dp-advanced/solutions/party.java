import java.util.*;

public class Main {
    static int bestParty(int[] boss, int[] joy) {
        // <solve> return -1;
        int[] come = new int[boss.length], stay = new int[boss.length]; // 내가 올 때와 안 올 때, 내 아래의 가장 큰 합
        for (int i = boss.length - 1; i >= 0; i--) { // 부하가 늘 뒤에 있으니 부하부터 정해진다
            come[i] += ⟦joy[i]⟧;
            if (i == 0) break;
            int up = boss[i] - 1;
            come[up] += ⟦stay[i]⟧; // 상사가 오면 나는 못 온다
            stay[up] += ⟦Math.max(come[i], stay[i])⟧; // 상사가 안 오면 나는 마음대로
        }
        return Math.max(come[0], stay[0]);
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] boss = new int[n];
        for (int i = 0; i < n; i++) boss[i] = Integer.parseInt(in.nextToken());
        int[] joy = new int[n];
        for (int i = 0; i < n; i++) joy[i] = Integer.parseInt(in.nextToken());
        System.out.println(bestParty(boss, joy));
    }
}
