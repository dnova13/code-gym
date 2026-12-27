import java.util.*;

public class Main {
    static List<Integer> coins(int amount, int[] unit) {
        int left = amount;
        List<Integer> picked = new ArrayList<>();
        for (int u : unit) { // 큰 것부터
            for (; left >= u; left -= u) picked.add(u);
        }
        return picked;
    }

    public static void main(String[] args) {
        System.out.println(coins(780, new int[]{500, 100, 50, 10}));
    }
}
