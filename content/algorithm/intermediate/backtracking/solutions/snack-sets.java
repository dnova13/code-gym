import java.util.*;

public class Main {
    // <solve> static List<String> snackSets(int target, int[] prices) {
    // <solve>     return List.of();
    // <solve> }
    static void pick(int[] prices, int start, int left, Deque<String> picked, List<String> out) {
        if (left == 0) {
            out.add(String.join("+", picked));
            return;
        }
        for (int i = start; i < prices.length; i++) {
            if (⟦prices[i] > left⟧) break; // 뒤는 더 비싸다
            picked.addLast(String.valueOf(prices[i]));
            pick(prices, ⟦i⟧, ⟦left - prices[i]⟧, picked, out);
            ⟦picked.removeLast()⟧;
        }
    }

    static List<String> snackSets(int target, int[] prices) {
        List<String> out = new ArrayList<>();
        pick(prices, 0, target, new ArrayDeque<>(), out);
        return out;
    }
    // <end>

    public static void main(String[] args) throws Exception {
        var in = new StringTokenizer(new String(System.in.readAllBytes()));
        int n = Integer.parseInt(in.nextToken());
        int target = Integer.parseInt(in.nextToken());
        int[] prices = new int[n];
        for (int i = 0; i < n; i++) prices[i] = Integer.parseInt(in.nextToken());
        var out = new StringJoiner("\n");
        for (var x : snackSets(target, prices)) out.add(String.valueOf(x));
        System.out.println(out);
    }
}
