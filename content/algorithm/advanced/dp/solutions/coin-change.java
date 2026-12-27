import java.util.*;

public class Main {
    static int minCoins(int amount, int[] unit) {
        // <solve> return -1;
        int[] best = new int[amount + 1];
        Arrays.fill(best, ⟦amount + 1⟧); // 답이 될 수 없는 큰 수
        best[0] = ⟦0⟧;
        for (int x = 1; x <= amount; x++) {
            for (int c : unit) {
                if (⟦c <= x⟧) best[x] = Math.min(best[x], ⟦best[x - c] + 1⟧);
            }
        }
        return best[amount] > amount ? -1 : best[amount];
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int units = Integer.parseInt(in.nextToken());
        int amount = Integer.parseInt(in.nextToken());
        int[] unit = new int[units];
        for (int i = 0; i < units; i++) unit[i] = Integer.parseInt(in.nextToken());
        System.out.println(minCoins(amount, unit));
    }
}
