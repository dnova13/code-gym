import java.util.*;

public class Main {
    static int bestTrade(int[] prices) {
        // <solve> return -1;
        int cheapest = prices[0], best = ⟦0⟧;
        for (int price : prices) {
            cheapest = ⟦Math.min(cheapest, price)⟧;
            best = Math.max(best, ⟦price - cheapest⟧);
        }
        return best;
        // <end>
    }

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int[] prices = new int[n];
        for (int i = 0; i < n; i++) prices[i] = Integer.parseInt(in.nextToken());
        System.out.println(bestTrade(prices));
    }
}
